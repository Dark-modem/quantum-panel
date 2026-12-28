# Eviction process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (eviction presentation,
naming, eviction variants, occupant/evictor/subject/
place/basis/notice/grace/readmission presentation,
keyboard and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`. This
document governs eviction itself: an occupant connection,
session, agent, engine, service, cache entry, or record
being forced out of its place before its natural end to
make room, enforce a limit, or apply a published safety
or retention rule — a server at its connection limit
taking no new connections, a session or agent forced out
beside expiry and revocation, an engine or service purged
or uninstalled beside a desired-state push, and a cache
or record cleared beside ordinary deletion. It is distinct
from preemption, which governs a challenger displacing an
incumbent; from reservation, which governs holding aside
before use; from expiry, which governs a natural end at a
published time; from revocation, which governs authority
withdrawn; from deletion, which governs a record
destroyed; from cancellation, which governs ending work
at its owner's request; from rollback, which governs
returning to a prior version or profile; and from a
capacity limit, a purge label, a session-expired toast,
or a clear action, none of which by itself states an
eviction. Eviction governs the forced removal itself: the
occupant, the evictor, the subject and place vacated, the
basis and selection rule, scope and limits, notice,
grace, evidence, what the occupant loses, preservation
or requeue, readmission, refusal, and closure. An occupant
merely refused entry was not evicted, an expired session
was not necessarily evicted, a deleted record was not
necessarily evicted, and silence, delay, or repeated
non-use never authorises forced removal by itself; that
judgement is published, never assumed. It changes no
surface, implements nothing, evicts nothing, and claims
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
| Eviction presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared eviction treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Eviction identity, occupant, evictor, subject, place, basis, selection rule, scope, notice, grace, loss, preservation, requeue, readmission, refusal, closure, retention, and eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner evicts an occupant on its own say-so, and no
owner treats another owner's silence as consent to
evict. QA only verifies and does not own a fix. UI/UX
does not implement panel code unless a manager task
explicitly expands scope. Backend publishes the occupant,
the evictor, the subject and place, and the basis,
selection rule, scope, notice, grace, loss, and closure rules;
UI/UX states how occupant, evictor, evicted,
refused, readmitted, and eviction-unknown are presented,
named, and reached. Neither may invent the other's half:
eviction never states a selection rule, a grace period, a
preservation, or a readmission Backend did not publish,
and no surface presents a capacity limit, a purge, an
expiry, or a clear action as a declared eviction in a
way another surface contradicts. A secret beside a
eviction-bearing surface is never eviction text, and
no credential, token, or private key is ever rendered to
prove who evicted whom.

## 2. Eviction on merged `dev` today

No eviction component ships, and forced removal is rebuilt
surface by surface from competing dialects. Across the
fourteen panel script, markup, and style files checked on
merged `dev`, `evict` and `prune` appear zero times,
while `cache` appears 155, `purge` 7, `expire` 40,
`session` 98, `capacity` 16, `pool` 640, `queue` 19,
`drop` 109, `clear` 107, `remove` 393, `delete` 181,
`limit` 151, and `forced-colors` zero. Whether a word
means a declared forced removal, a refused new entry, a
natural expiry, withdrawn authority, a purge, a cleared
cache, or a destroyed record is carried by adjacency and
a local label, and no surface names occupant, evictor,
subject, place, basis, selection rule, scope, notice,
grace, evidence, loss, preservation, readmission,
refusal, and closure together beside the subject.

Pool capacity is the first dialect, the limit named and
the occupant forced out left unstated. The pool surface
honestly says a server at its connection limit takes no
new connections until it drops below 90% of it
(`index.html:3995`), the performance surface honestly
sizes pool counts from pool-full errors, active
connections, CPU, and free RAM (`app.js:906`,
`index.html:2680`, `2702`), and applying capacity honestly
says pool sizes were saved and the tunnel restarted with
them (`app.js:6056`). Yet no surface names which existing
connection, if any, is forced out to make room, which
selection rule chooses it, what notice or grace it gets,
what it loses, or whether it is readmitted, so refused
entry, evicted occupant, restarted tunnel, and
eviction-unknown are one limit or toast apart and a
capacity limit reads as a declared eviction.

Session and agent removal is the second dialect, expiry
and revocation named and forced removal left unstated.
The agents surface honestly says revoked agents can never
connect again (`app.js:642`), logout is honestly
best-effort and always falls through to the login screen
(`app.js:550`, `4637`), and an expired session is named
in words (`app.js:224`, `8172`; `meshtabs.js:334`). Yet
no surface names whether a live session or agent may be
forced out before expiry to enforce a limit, who the
evictor is, what notice or grace applies, what work is
lost, or what readmission requires, so expired, revoked,
logged out, evicted, and eviction-unknown are one login
screen apart.

Engine and service purge is the third dialect, removal
named in full and its eviction basis left local. The
Bagher surface honestly confirms that purge stops and
removes all Bagher systemd services, deletes units,
removes generated configs, clears firewall rules, resets
the tunnel, and preserves the SSH keypair
(`app.js:10766`), and the engine surface honestly says
uninstall stops the engine and deletes its files and
settings on that agent, with an enabled tunnel to disable
first (`meshtabs.js:157-159`), because turning the
desired flag off makes the agent delete the engine, its
files, and its settings (`meshtabs.js:3197-3198`). Yet no
surface names the occupant and place in eviction terms,
what notice affected tunnels received, what was preserved
beyond the named keypair, or what readmission restores,
so purged, uninstalled, desired-off, deleted, and
eviction-unknown are one confirm apart and a purge label
reads as a declared eviction.

Cache and record clearing is the fourth dialect, clearing
named and the occupant discarded left unstated. The chart
surface honestly clears the chart cache on hide so a
long-hidden tab does not burst on return (`app.js:8911`),
the traffic surface honestly says a deleted tunnel or
topology is purged server-side and must never resurrect
its row (`app.js:8617`), and artifact deletion is named
beside its artifact (`app.js:14211`). Yet no surface
names which entries are forced out under what selection
rule, what evidence or history is lost, what is preserved,
or whether an evicted entry can return, so cleared,
purged, deleted, expired, and eviction-unknown are one
absence apart and clearing reads as an eviction rule.
`title=` appears 114 times across the checked files.

## 3. The eviction contract

- **Eviction must earn its authority.** A subject is
  presented as evicted only at a strength that names a
  real, Backend-published occupant, evictor, subject,
  place, basis, and selection rule, scope, notice, grace,
  loss, and closure rules, and a manager verdict records
  why that variant, rather than a capacity limit, an
  override label, a conflict toast, a busy flag, or direct
  labelling, carries the meaning. Eviction never creates
  a selection rule, a grace period, a preservation, or an
  eligibility Backend did not publish, never evicts by
  silence, delay, or repeated non-use, and never extends
  one eviction to a neighbouring connection, session, cache entry,
  engine, or record, never substitutes for a heading, caption,
  or empty state, and operational status is never carried
  by a silent push or refresh alone. Presenting a refusal
  as an eviction, a failure as an eviction, a queued
  evictor as the new occupant, and an unknown
  occupant as nobody are forbidden.
- **One family, named variants, declared semantics.**
  Eviction is exactly one of: capacity eviction (a named
  occupant connection or run forced out of a named place
  to make room against its limit, selection rule, notice,
  grace, loss, and readmission consequences); session
  eviction (a named occupant session or agent forced out
  before expiry against its evictor, notice, loss, and
  readmission consequences); engine eviction (a named
  occupant engine or service purged or uninstalled against
  its basis, preservation, and readmission consequences);
  record eviction (a named occupant cache entry or record
  forced out against its selection rule, evidence loss,
  preservation, and return consequences); or no eviction,
  declared as such (occupant unknown, in words). Each
  variant states its occupant, evictor, subject, place,
  basis, selection rule, scope, notice, grace, and closure
  in the same declaration and is never a second toast,
  badge, or refresh button in eviction clothing.
- **Occupant, evictor, evicted, and
  eviction-unknown are four facts.** A holder still in
  place, a evictor waiting or refused, a holder actually
  evicted before its natural end, and a holder whose
  eviction was never published are each named in words
  and never collapsed into one dash, zero, pill, dot,
  toast, or absence. Refused, queued, draining, grace,
  preserved, requeued, readmitted, superseded, expired,
  closed, shared, and unreported are distinct further
  facts, eviction is never dressed as safe or as failed
  without the published rule, and eviction never masks
  down, cut, expired, revoked, or not-serving — those facts
  are named beside it.
- **One subject, one eviction rule.** The same subject
  keeps one declared occupant, evictor, place,
  basis, selection rule, and scope rule on card, table, chart,
  meter, tooltip, and copied report, or the difference is a
  declared variant with its rule named in words where the
  values are compared. A capacity limit beside a refused entry
  judged as an eviction, a purge beside the occupant it
  evicted never named, an expiry beside its occupant,
  and an occupant named on one surface and reversed on
  another are forbidden without that declaration; `title`
  alone is never the eviction.
- **Eviction is a Backend fact, and says so.** An
  occupant, evictor, place, basis, selection rule, scope,
  notice, grace, loss, and closure outcome run on the exact
  Backend-published basis, never on a browser timer, a
  string comparison of loaded reports, a source enum the
  browser maps to a friendlier word, or a fallback
  occupant, and the surface names that basis — and what
  filling, expiring, revoking, purging, clearing,
  confirming, rolling back, starting, cancelling, or deleting the subject does to the
  eviction — in words where a evicted label could
  appear to contradict the evidence. Occupants, evictors,
  places, bases, priorities, scopes, notices, and graces
  are Backend facts and are never decided by a browser
  percent, a meter width, or a refresh habit.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable occupant, evictor, place,
  basis, selection rule, scope, notice, grace, or eviction
  outcome is named in words and never a bare dash, a hidden
  hint, an empty plan, an occupant the browser supplies, or
  a silently swallowed fetch; a failed eviction read names
  the failure, which part of the basis still stands, and the
  retry, and never leaves a stale verdict dressed as
  current. State text follows the single copy system in
  section 7.
- **One presentation pattern per variant.** Each variant
  declares one pattern — capacity surface with occupant,
  limit, and readmission consequences reachable, session
  surface with occupant and expiry or revocation declared
  apart, engine surface with occupant, preservation, and
  readmission declared, or record surface with occupant
  entry, evidence loss, and return reachable — with its
  keyboard model stated once; the same subject is never
  evicted on one surface, merely expired on another, and
  absent on a third without a verdict recording why.
  Acting on an eviction states whether it evicts, refuses,
  queues, drains, preserves, requeues, readmits, closes,
  or deletes, what evidence it re-reads, and what stop and
  rollback do to the basis, before the operator commits; a
  destructive eviction or closure confirms with focus on
  Cancel and names the occupant it ends.
- **Eviction is a promise kept in words.** An occupant,
  evictor, place, basis, selection rule, or scope is never
  changed without the old and new rules both named in words
  before the change; a partial eviction names which
  subjects were evicted and which were not, an empty or
  invalid eviction field is refused in words, never parsed
  as no occupant, unlimited selection rule, off, or a default,
  and a refused, readmitted, or closed eviction is a named
  state, never a silent absence. Declared eviction is part
  of the value: card, table, chart, meter, and copied report
  carry one subject under one declared eviction rule, and
  eviction never turns an eviction-unknown basis into a
  verdict or a pending confirmation into a declared basis.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published occupant, evictor, subject,
  place, basis, selection rule, scope, and state; capacity
  eviction names its occupant and readmission, session
  eviction its occupant and expiry apart, engine eviction
  its occupant and preservation, record eviction its
  occupant entry and evidence loss, and a secret beside a
  eviction-bearing surface is never eviction text.
  Eviction is never auto-corrected by a decision; forcing a
  eviction, refusal, readmission, or closure is a
  separate, confirmed operator action on the exact subject
  and place.
- **Type and colour come from tokens only.** Eviction text
  is set from the declared token at or above the 12px floor,
  selected geometry comes from spacing tokens, and literal
  sizes are closed. Occupant, evictor, evicted,
  eviction-unknown, warning, and critical states are never
  carried by accent colour, badge, dot, ring, glyph, or
  disabled styling alone; the state reads in words and in its
  pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical eviction values stay one
  token isolated in `<bdi>` under Q4, occupant and basis
  words stay with them, and no mirroring reverses occupant
  and evictor, giver and receiver, before and after,
  numerator and denominator, Iran and foreign, inside and
  outside the tunnel, or download and upload. Fixed agent
  order under D4 is never re-sorted by an eviction state.
- **Eviction keeps its identity and actions.** Each
  eviction-bearing subject or verdict names its subject in
  words, its occupant, evictor, place, basis, and
  selection rule are stated beside it and never by colour or glyph
  alone, and any action inside or beside an eviction-bearing
  surface is a real control keeping the 32px fine-pointer and
  44px touch floors. No eviction option, subject, place,
  or rollback path is reachable only by hover or `title`.
- **Size and survival are declared.** An eviction-bearing
  subject wraps with its surface without clipping subject,
  occupant, evictor, place, basis, selection rule, scope,
  notice, grace, closure, consequence, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page into
  horizontal scroll, and a truncating eviction surface is a
  named variant with a keyboard-reachable path to the full
  declaration, never an omitted row alone. In forced-colors,
  eviction identity and state survive in system colours and
  words; under reduced-motion, an eviction-bearing word still
  updates in words without moving content or implying a basis
  that has not been accepted.

## 4. Proposal gate

Every eviction change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
capacity limit, an override label, a conflict toast, a busy
flag, or direct labelling cannot carry the meaning as well;
the eviction identity, occupant, evictor, subject,
place, basis, selection rule, scope, notice, grace, loss,
closure, and coverage semantics as published by Backend,
including what happens on failure, pending, partial
eviction, refusal, grace expiry, grace expiry,
rollback, and re-measurement and when the eviction takes
effect; the variant and its presentation pattern and
occupant/evictor/evicted/eviction-unknown rule; the
surfaces and sections affected; the eviction and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; eviction wording in FA and
EN; truncation, wrap, and scroll behaviour; direction
behaviour in FA/RTL and EN/LTR; the executing and accepting
owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A record
missing any field is returned, not accepted. Repurposing
eviction to fake a declared basis, hide a loss, overwrite a
basis silently, spend a grace or confirmation window silently,
evict a value, or carry state is forbidden. No data, state,
rule, or effect is invented here; an unproven eviction stays
unbuilt. A proposal without a manager verdict changes nothing
and receives no credit; a pending pull request never moves a
tally.

## 5. Eviction proof, every change

Proof is per surface, never per eviction in isolation, in FA
and EN, light and dark.

- Every eviction actually takes effect with its declared
  variant and semantics: the declared occupant, evictor,
  subject, place, basis, and selection rule are present at that
  call site, verified in the rendered layout, not assumed from
  the control name.
- The eviction is announced with its subject and scope;
  occupant, evictor, evicted, and eviction-unknown read
  in words, and empty, loading, and failed states are named,
  never an exact value, a bare dash, a bare question mark, a
  supplied zero, a hidden hint, or a silently swallowed read.
- Boundary cases are proven at the boundary: subjects at
  declaration, at refusal, at grace expiry, at readmission,
  and across eviction render the declared state, verdict,
  and label, a evicted claim follows exactly the declared
  rule, a partial eviction names every subject's outcome,
  confirmation expiry rolls back in words, a failed read names
  which part of the basis still stands, and one subject keeps
  one eviction rule wherever it is compared.
- Visual, DOM, tab, and assistive order agree in both plans;
  the value and its words stay together, and no
  occupant/evictor, giver/receiver, sent/received,
  numerator/denominator, or download/upload pair is silently
  reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, occupant,
  evictor, place, basis, selection rule, scope, notice, grace,
  closure, consequence, or action control is hidden, clipped,
  or pushed into page horizontal scroll, and actions keep the
  32/44 floors.
- Subject identity and state read from words beside the
  eviction; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; eviction controls are
  reachable by keyboard with effect announced, a destructive
  eviction or closure confirms with focus on Cancel, and a
  eviction change never strands focus or removes its result.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion,
  eviction-bearing updates still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never eviction acceptance, and code reading alone
never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, presentation pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared eviction
   treatment and the pilot surface in one pull request per task
   branch, titled with name and role; Frontend #2 adopts in its
   own sections. Variant, semantics, effect, and parity change
   together, never the surface now and parity later.
4. **Verify** — QA re-checks every named surface by keyboard,
   in forced-colors, across collapse widths and both plans; the
   denominator never silently shrinks, and a removed dialect
   needs scripted proof of no consumption on the merged tree,
   including dynamically built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard result;
   the manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are
   re-measured on the same denominators; screenshots are
   re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys
  and exact FA/EN text of #77 are the single basis for state
  text. No parallel system, synonymous key, or new hardcoded
  text may be created. Implementation wires the same 62 keys,
  adds `tuNoVitals` with the approved #200 text, and removes
  the 29 dead keys only after proof of no consumption, with
  tests. Frontend #1 and Frontend #2 execute in their own
  sections; UI/UX owns text and acceptance; QA verifies. Zero
  of 62 keys are wired today. Eviction state and empty text
  follow the same rule; no eviction or scope word is baked
  into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. A evicted subject
  inside that drawer follows this process, and closing the
  drawer returns focus to the invoking action. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:259`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No eviction change waives either gate; a
  destructive action beside an eviction-bearing surface still
  confirms with focus on Cancel, and a busy action still
  announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale-evidence threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no eviction
  labels a surface fresh, stale, online, or offline from an
  invented comparison, and no bulk-selection eviction pattern
  is introduced under D1.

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

Unlike denominators are never added, averaged, or turned into
one eviction score. An eviction change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
subject, occupant, evictor, place, basis, selection rule,
scope, notice, grace, closure, and identity in words, C4
eviction, loss, consequence, and named states stated, C5
direction and values honest in FA/RTL and EN/LTR, C6 keyboard,
touch, RTL, and forced-colors, C7 P0 gate closed, C8
screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is
the only pass; family and semantics, occupant and basis and
identity, eviction and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one
meaning carries pool-capacity, session-and-agent,
engine-purge, and cache-clearing dialects with no declared
occupant, evictor, place, basis, selection rule, scope,
notice, grace, or closure, a connection limit with no
evicted occupant beside it, an expired session with no
forced-removal rule beside it, a purge with no preserved
or readmitted occupant beside the result, and unreported
counterparts rendered as the same absence as no occupant,
with unknown, loading, and failed collapsed into dashes,
absence, fallback occupants, or swallowed reads and no
forced-colors layer, while both P0
gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance, compliance,
or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| EVI1 | Manager verdict adopting this eviction process | Manager, UI/UX |
| EVI2 | One eviction family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| EVI3 | Subject, occupant, evictor, place, basis, selection rule, scope, notice, grace, and closure declared for every variant, FA and EN | Frontend #1, Backend |
| EVI4 | Subject identity, occupant, and basis in words beside the eviction-bearing form, never a bare number or toast | Frontend #1, QA |
| EVI5 | Unknown, loading, and failed eviction states named | Frontend #2, Backend |
| EVI6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| EVI7 | One presentation pattern per variant, state, focus survival | Frontend #1, QA |
| EVI8 | Eviction state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| EVI9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| EVI10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next pool-capacity, session,
agent, engine-purge, or cache-clearing change so variant,
subject, occupant, evictor, place, basis, selection rule,
scope, notice, and grace apply from the start. It takes
its exact place after a fresh manager verdict; the
design-docs index update remains last, after a recount.
