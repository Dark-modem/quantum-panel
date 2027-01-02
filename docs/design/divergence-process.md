# Divergence process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (divergence presentation,
naming, divergence variants, fork-point/side-A/side-B/
each-side-moved/conflict presentation, keyboard and touch
behaviour, and visual acceptance). Scope: the six
sections `dashboard`, `agents`, `topologies`, `tunnels`,
`cores`, and `benchmark`. This document governs
divergence itself: two sides that once agreed and have
each moved since — a panel and its peer each holding
state the other has not seen, a desired state and an
actual state that both changed, a catalog, manifest,
and driver that no longer describe the same methods, and
a running build and a channel that each advanced. It
is distinct from drift, which governs distance from one
reference; from convergence, which governs arrival; from
reconciliation, which governs closing a gap; from
synchronization, which governs two copies agreeing; and
from freshness, which governs how old a reading is.
Divergence governs the fork: the last point both sides
agreed, what each side changed since, which side moved
first or further, whether the changes conflict or can
both stand, and what choosing either side discards.
Neither side is stale, wrong, or the reference by
default; that judgement is published, never assumed. It changes no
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
| Divergence presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared divergence treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Divergence identity, fork point, side A, side B, each-side-moved, conflict, tolerance, consequence, and eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes the fork point, both sides, what each side
changed, the conflict rule, and the consequence
divergence is judged by; UI/UX states how diverged,
compatible, and unmeasured are presented, named, and
reached. Neither may invent the other's half:
divergence never states a fork point, a side, or a
conflict Backend did not publish, and no surface
presents one side as current and the other as diverged
in a way another surface contradicts.

## 2. Divergence on merged `dev` today

No divergence component ships, and the fork is rebuilt
surface by surface from competing dialects. Across the
twenty-one panel script, markup, and style files checked
on merged `dev`, `diverg` appears zero times, while
`drift` appears seven — in code comments, never as an
operator-facing state — `desired` nine, `actual` twelve,
`converge` five, `reconcil` four, `synchron` four,
`skew` zero, and `forced-colors` zero, while `stale`
appears 36 times, `mismatch` 12, `conflict` 27,
`version` 338, `generation` seven, and `revision` five.
Whether a word means both sides moved, one side behind,
counts that disagree, or a reading grown old is carried
by adjacency and a local label, and no surface names
fork point, side A, side B, and what each side changed
together beside the subject it holds.

Core version divergence is the fullest grammar, one side read as the reference and still
local. The cores page honestly derives each engine's
newest known version from stored artifacts and agent
detail, honestly refuses to let a hello catalogue
version mark a core outdated (`app.js:12784-12785`),
honestly counts installed versions that differ from
that newest version as outdated (`app.js:12868-12870`),
and honestly names the count in words beside an Update
action (`app.js:12966-12971`). Yet the newest side is
assembled in the browser by string comparison of
whatever artifacts and reports happened to load
(`app.js:12777`, `12813`), the counting function is
named `coresStale` so both-sides-moved and reading age
share one word, an agent whose page could not be read
is neither diverged nor current, and no surface names
the fork point both versions last agreed at, what the
installed side changed since, or whether the two can
both stand, so diverged, merely behind, and unmeasured
are one card apart.

Peer divergence is the second dialect, a fork named only as unverified. The dashboard honestly
refuses to call a peer connected while
`peer_sync_required` stands and renders warn and
"mesh unverified" in words (`app.js:1501-1502`,
`3735-3736`), and the update card honestly classifies
the running build against the channel's latest as a
real update, a channel switch, or an unverified path,
separating "Check failed" from "You're up to date"
(`app.js:4896-4905`, `5147`). Yet no surface names
which panel changed what since they last agreed, which
side moved first, or whether both sides' changes can
stand, and a stale release selection is refused only
at commit time by a generation check (`app.js:4821`,
`4832`), so both-moved, one-behind, and unmeasured are
one chip apart and pinging reads as agreement.

Desired-state divergence is the third dialect, a gap with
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
the actual state against the desired one, what each
side changed since they last agreed, or whether an
offline, revoked, or never-connected agent is diverged,
pending, or simply unreported, so desired, actual, and
diverged are one card grammar apart and asking reads
as agreement and overwriting reads as resolving. The mesh profile push honestly arms a
120 s automatic rollback and asks for confirmation in
a banner (`mesh.js:104-107`), but a push toast names
a revision only when one comes back (`mesh.js:1554`),
so confirmed, rolled back, and diverged are one toast
apart.

Catalog divergence is the fourth dialect, divergence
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
fork point the three sources last agreed at, which
source moved, or whether the counts were read at the
same moment, so diverged, agreeing, and unreadable are
one dash apart and equal counts read as agreement.
`title=` appears 117 times across the checked files.

## 3. The divergence contract

- **Divergence must earn its fork.** A subject is
  presented as diverged only at a strength that names a
  real, Backend-published fork point, both sides, what
  each side changed since, and the conflict rule,
  and a manager verdict records why that variant,
  rather than a stale label, a count, or direct
  labelling, carries the meaning. Divergence never creates
  a reference, a magnitude, a tolerance, or an
  eligibility Backend did not publish, never substitutes
  for a heading, caption, or empty state, and
  operational status is never carried by a silent push
  or refresh alone. Presenting one side as diverged without
  a fork point, pushed as agreed, refreshed as current,
  and equal counts as agreement are forbidden.
- **One family, named variants, declared semantics.**
  Divergence is exactly one of: version divergence (a named
  installed or running version against a named
  reference version, with distance named); desired-state
  divergence (a named desired state against a named actual,
  with divergent named per subject); catalog divergence
  (named sources describing one subject, with the
  reference source and mismatches named); reporting
  divergence (a named last report against a named expected
  cadence, with age named); or no divergence, declared as
  such (the divergence is accepted in words). Each
  variant states its reference, observed, magnitude,
  and tolerance in the same declaration and is never a
  second toast, badge, or refresh button in divergence
  clothing.
- **Diverged, compatible, and unmeasured are three
  facts.** A subject proven outside tolerance, a
  subject proven inside it, and a subject never
  measured are each named in words and never collapsed
  into one dash, zero, badge, dot, toast, or absence.
  Pending, partially applied, rolled back, revoked,
  and unreported are distinct further facts, divergence is
  never dressed as converged or as failed without the
  published rule, and divergence never masks down, cut,
  expired, revoked, or not-serving — those facts are
  named beside it.
- **One subject, one divergence rule.** The same subject
  keeps one declared reference, tolerance, magnitude
  basis, and direction rule on card, table, chart,
  meter, tooltip, and copied report, or the difference
  is a declared variant with its rule named in words
  where the values are compared. A version judged
  outdated beside a count judged equal, a desired state
  pushed beside an actual never read, a last-good view
  beside a fresh one, and a reference named on one
  surface and reversed on another are forbidden without
  that declaration; `title` alone is never the divergence.
- **Divergence is a Backend fact, and says so.** A reference,
  a magnitude, a since-when moment, a rate, and a
  tolerance outcome run on the exact Backend-published
  reference and observed values, never on a browser
  timer, a string comparison of loaded reports, a
  printed elapsed count, or a fallback reference, and
  the surface names that basis — and what updating,
  pushing, or accepting the divergence does — in words where
  a diverged label could appear to contradict the
  evidence. References, tolerances, rates, and
  consequences are Backend facts and are never decided
  by a browser percent, a meter width, or a refresh
  habit.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable reference, observed value,
  magnitude, tolerance, or since-when is named in words
  and never a bare dash, a hidden hint, an empty plan,
  a reference the browser supplies, or a silently
  swallowed fetch; a failed divergence measurement names the
  failure, which side still holds which value, and the
  retry, and never leaves a stale verdict dressed as
  current. State text follows the single copy system
  in section 7.
- **One presentation pattern per variant.** Each variant
  declares one pattern — version surface with reference
  and distance reachable, desired-state surface with
  per-subject divergence declared, catalog surface with
  mismatches reachable, or reporting surface with age
  and cadence declared — with its keyboard model stated
  once; the same subject is never diverged on one
  surface, current on another, and absent on a third
  without a verdict recording why. Acting on divergence
  states whether it updates, pushes, deletes, or
  overwrites, what evidence it re-reads, and what stop
  and rollback do, before the operator commits; a
  destructive overwrite or rollback confirms with focus
  on Cancel and names the divergence it discards.
- **A magnitude is a promise kept in words.** A
  reference, tolerance, or direction rule is never
  changed without the old and new rules both named in
  words before the change; a partial correction names
  which subjects converged and which did not, an empty
  or invalid magnitude field is refused in words, never
  parsed as zero, off, or a default, and a diverged or
  rolled-back item is a named state, never a silent
  absence. Declared divergence is part of the value: card,
  table, chart, meter, and copied report carry one
  subject under one declared divergence rule, and divergence
  never turns an unmeasured side into a verdict or a
  pending confirmation into agreement.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published reference, observed value,
  magnitude and direction between them, tolerance, and
  state; version divergence names its reference and distance,
  desired-state divergence its per-subject divergence,
  catalog divergence its reference source and mismatches, and
  reporting divergence its age and cadence, and a secret
  beside a diverging surface is never divergence text. Divergence
  is never auto-corrected by a decision; forcing
  convergence is a separate, confirmed operator action
  on the exact subject and divergence.
- **Type and colour come from tokens only.** Divergence text
  is set from the declared token at or above the 12px
  floor, selected geometry comes from spacing tokens,
  and literal sizes are retired. Diverged, within
  tolerance, unmeasured, warning, and critical states
  are never carried by accent colour, badge, dot, ring,
  glyph, or disabled styling alone; the state reads in
  words and in its pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree
  in FA/RTL and EN/LTR; technical divergence values stay one
  token isolated in `<bdi>` under Q4, reference and
  observed words stay with them, and no mirroring
  reverses reference and observed, behind and ahead,
  before and after, numerator and denominator, Iran and
  foreign, inside and outside the tunnel, or download
  and upload. Fixed agent order under D4 is never
  re-sorted by a divergence state.
- **Divergence keeps its identity and actions.** Each diverging
  subject or verdict names its subject in words, its
  reference, observed value, and magnitude are stated
  beside it and never by colour or glyph alone, and any
  action inside or beside a diverging surface is a real
  control keeping the 32px fine-pointer and 44px touch
  floors. No divergence option, subject, magnitude, or
  rollback path is reachable only by hover or `title`.
- **Size and survival are declared.** A diverging subject
  wraps with its surface without clipping subject,
  reference, observed, magnitude, direction, tolerance,
  since-when, consequence, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page
  into horizontal scroll, and a truncating divergence surface
  is a named variant with a keyboard-reachable path to
  the full declaration, never an omitted row alone. In
  forced-colors, divergence identity and state survive in
  system colours and words; under reduced-motion, a
  diverging word still updates in words without moving
  content or implying convergence that has not arrived.

## 4. Proposal gate

Every divergence change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why
a stale label, a count, or direct labelling cannot
carry the meaning as well; the divergence identity,
reference, observed, magnitude, direction, tolerance,
rate, and coverage semantics as published by Backend,
including what happens on failure, pending, partial
correction, conflict, confirmation expiry, rollback,
and re-measurement and when the divergence takes effect;
the variant and its presentation pattern and
diverged/within-tolerance/unmeasured rule; the surfaces
and sections affected; the divergence and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; divergence wording in FA
and EN; truncation, wrap, and scroll behaviour;
direction behaviour in FA/RTL and EN/LTR; the executing
and accepting owners; the single denominator that will
move; and the rollback, which is the exact merge commit
to revert. A record missing any field is returned, not
accepted. Repurposing divergence to fake agreement, hide a
divergence, overwrite a side silently, spend a
confirmation window silently, hold a value, or carry
state is forbidden. No data, state, rule, or effect is
invented here; an unproven divergence stays unbuilt. A
proposal without a manager verdict changes nothing and
receives no credit; a pending pull request never moves
a tally.

## 5. Divergence proof, every change

Proof is per surface, never per divergence in isolation, in
FA and EN, light and dark.

- Every divergence actually takes effect with its declared
  variant and semantics: the declared reference,
  observed value, and magnitude are present at that
  call site, verified in the rendered layout, not
  assumed from the control name.
- The divergence is announced with its subject and scope;
  diverged, within tolerance, and unmeasured read in
  words, and empty, loading, and failed states are
  named, never an exact value, a bare dash, a bare
  question mark, a supplied zero, a hidden hint, or a
  silently swallowed read.
- Boundary cases are proven at the boundary: subjects
  just inside, at, and just outside each tolerance
  render the declared state, verdict, and label, a
  direction reversal follows exactly the declared rule,
  a partial correction names every subject's outcome,
  confirmation expiry rolls back in words, a failed
  measurement names which side holds which value, and
  one subject keeps one divergence rule wherever it is
  compared.
- Visual, DOM, tab, and assistive order agree in both
  plans; the value and its words stay together, and no
  reference/observed, behind/ahead, sent/received,
  numerator/denominator, or download/upload pair is
  silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject,
  reference, observed, magnitude, direction, tolerance,
  since-when, consequence, or action control is hidden,
  clipped, or pushed into page horizontal scroll, and
  actions keep the 32/44 floors.
- Subject identity and state read from words beside the
  divergence; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; divergence controls
  are reachable by keyboard with effect announced, a
  destructive overwrite or rollback confirms with focus
  on Cancel, and a divergence change never strands focus or
  removes its result.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under
  reduced-motion, diverging updates still without moving
  content.

A surface that cannot be proven is recorded as unproven
with its owner and next step, never rounded up to a
pass. Green CI alone is never divergence acceptance, and
code reading alone never passes an effect or wording
item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals
   and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, presentation pattern, and state rule
   before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared divergence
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
   are re-converged, never carried over from the old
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
  Divergence state and empty text follow the same rule; no
  divergence or scope word is baked into markup in one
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
  evidence. No divergence change waives either gate; a
  destructive action beside a diverging surface still
  confirms with focus on Cancel, and a busy action still
  announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale-evidence threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no divergence
  labels a surface fresh, stale, online, or offline from
  an invented comparison, and no bulk-selection divergence
  pattern is introduced under D1.

## 8. Denominators — kept separate, never summed

| Denominator | Current merged-evidence tally |
| --- | --- |
| Visual criteria, 59 | 7 pass / 41 partial / 11 fail |
| Screenshots, 108 | 0 converged; 94 shootable / 14 blocked |
| Frontend pilot, 48 | 0 pass |
| Keyboard/focus, 48 | 11 pass / 32 partial / 5 fail |
| RTL/theme, 48 | 12 pass / 35 partial / 1 fail |
| Accessibility audit, 48 | 0 pass / 43 partial / 5 fail |
| Fix queue 1, 28 | 2 closed / 14 partial / 12 open |
| SC9 side keys, 62 | 0 wired |

Unlike denominators are never added, averaged, or turned
into one divergence score. A divergence change names the single
denominator it moves; moving a tally requires merged
evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 subject, reference, observed, magnitude,
direction, and identity in words, C4 divergence, tolerance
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
is the only pass; family and semantics, reference and
magnitude and identity, divergence and named states,
direction, and keyboard/touch/RTL/forced-colors are
partial because one meaning carries version,
desired-state, catalog, and reporting dialects with no
declared reference, observed, magnitude, direction, or
tolerance, a browser-assembled newest version counted
by a function named for staleness, a release
classification folding up-to-date and check-failed into
one state, desired state with no actual beside the
agent, and unreported counts rendered as the same dash
as a mismatch,
with unknown, loading, and failed collapsed into dashes,
absence, fallback references, or swallowed reads and no
forced-colors layer, while both P0 gates and screenshot
evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or sign-off
is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| DVG1 | Manager verdict adopting this divergence process | Manager, UI/UX |
| DVG2 | One divergence family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| DVG3 | Subject, reference, observed, magnitude, direction, and tolerance declared for every variant, FA and EN | Frontend #1, Backend |
| DVG4 | Subject identity, reference, and since-when in words beside the diverging form, never a bare silence or badge | Frontend #1, QA |
| DVG5 | Unknown, loading, and failed divergence states named | Frontend #2, Backend |
| DVG6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| DVG7 | One presentation pattern per variant, state, focus survival | Frontend #1, QA |
| DVG8 | Divergence state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| DVG9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| DVG10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next version,
desired-state, catalog, or reporting change so variant,
subject, reference, observed, magnitude, and direction
apply from the start. It takes its exact place after a
fresh manager verdict; the design-docs index update
remains last, after a recount.
