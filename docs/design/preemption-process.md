# Preemption process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (preemption presentation,
naming, preemption variants, incumbent/challenger/subject/
resource/basis/notice/grace/restoration presentation,
keyboard and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`. This
document governs preemption itself: an incumbent holder,
run, route, port, share, engine, or desired state being
displaced before its natural end by a challenger under a
published priority, authority, or safety rule — failover
traffic moving to the next healthy server, a port claim
refused or taken beside an existing owner, an operator
override displacing an observed fact, a desired-state push
displacing what an agent currently runs, and benchmark or
operation work displaced, refused, or left queued beside a
run already holding the pair. It is distinct from
reservation, which governs holding aside before use; from
allocation, which governs actual assignment; from
failover, which governs continuity after failure; from
override, which governs a manual value beside an observed
one; from cancellation, which governs ending work at its
owner's request; from rollback, which governs returning
to a prior version or profile; from escalation, which
governs moving a matter to another owner; and from a
priority number, a busy flag, a conflict toast, or a
refusal, none of which by itself states a preemption.
Preemption governs the displacement itself: the incumbent,
the challenger, the subject and resource displaced, the
basis and priority rule, scope and limits, notice, grace,
evidence, what the incumbent loses, compensation or
requeue, restoration, refusal, and closure. A challenger
waiting is not yet preempting, a refused claim displaced
nobody, a failed incumbent was not necessarily preempted,
and silence, delay, or repeated non-use never authorises
displacement by itself; that judgement is published,
never assumed. It changes no surface, implements nothing,
preempts nothing, and claims no sign-off. Open pull
requests are pending and receive no credit; only merged
`dev` evidence counts.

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
| Preemption presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared preemption treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Preemption identity, incumbent, challenger, subject, resource, basis, priority, scope, notice, grace, loss, compensation, requeue, restoration, refusal, closure, retention, and eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner displaces an incumbent on its own say-so, and no
owner treats another owner's silence as consent to
preempt. QA only verifies and does not own a fix. UI/UX
does not implement panel code unless a manager task
explicitly expands scope. Backend publishes the incumbent,
the challenger, the subject and resource, and the basis,
priority, scope, notice, grace, loss, and closure rules;
UI/UX states how incumbent, challenger, displaced,
refused, restored, and preemption-unknown are presented,
named, and reached. Neither may invent the other's half:
preemption never states a priority, a grace period, a
compensation, or a restoration Backend did not publish,
and no surface presents a priority number, an override, a
conflict, or a busy flag as a declared displacement in a
way another surface contradicts. A secret beside a
preemption-bearing surface is never preemption text, and
no credential, token, or private key is ever rendered to
prove who displaced whom.

## 2. Preemption on merged `dev` today

No preemption component ships, and displacement is rebuilt
surface by surface from competing dialects. Across the
eleven panel script, markup, and style files checked on
merged `dev`, `preempt`, `evict`, `takeover`, `supersed`,
and `displace` appear zero times, while `priority`
appears 24, `override` 18, `interrupt` 8, `busy` 155,
`reserved` 12, `conflict` 26, `refus` 24, `cancel` 88,
`rollback` 31, and `forced-colors` zero. Whether a word
means a declared displacement, a routing preference, a
manual value, a refused claim, a desired-state push, or
work another run may not start is carried by adjacency and
a local label, and no surface names incumbent, challenger,
subject, resource, basis, priority, scope, notice, grace,
evidence, loss, compensation, restoration, refusal, and
closure together beside the subject.

Failover priority is the fullest grammar, takeover named
and still local, displacement reduced to a mode hint. The
cluster surface honestly says failover puts all traffic on
the first healthy server by lowest priority number and
the next one takes over within seconds (`app.js:10978`),
honestly separates weight for balance, sticky, and least
connections from priority for failover (`app.js:11087`),
and takes a priority number per member
(`app.js:11113`). Yet no surface names which incumbent
was displaced, which challenger displaced it, under what
health evidence, with what notice or grace, what
connections the incumbent lost, or whether it is restored
when healthy again, so displaced, merely unhealthy, and
preemption-unknown are one hint apart and a priority
number reads as a declared preemption. Latency mode
honestly says traffic moves only when another server is
clearly faster for 10 seconds (`app.js:10981`), a grace
rule with no incumbent named beside the result.

Port conflict is the second dialect, refusal named and
displacement left unstated. The ports surface honestly
separates allocated, reserved, and observed ports and
says the panel allocates carrier ports and refuses
conflicts (`mesh.js:150-152`), renders allocated ports
with purpose and owner key in a `title`
(`mesh.js:1939-1941`), and renders reserved ports as
bare dim pills (`mesh.js:1942-1946`). The Xray surface
honestly says a port another panel uses is refused with
its owner named and a free one suggested (`app.js:6967`),
while the TLS surface names a port conflict in words and
refuses certificate issue beside it (`app.js:8054-8055`,
`8088-8089`). Yet no surface names whether a challenger
may ever displace an incumbent port owner, what priority
would allow it, what notice or grace the incumbent gets,
or what restoration follows, and the rescue copy honestly
collapses the reason into "Skipped (busy or reserved)"
(`app.js:1072`), so refused, busy, held, displaced, and
preemption-unknown are one pill or toast apart.

Override and desired state are the third dialect, a manual
or pushed value displacing the current fact with no
displacement record. Agent detail honestly labels a
manual address "Operator override (unverified)"
(`meshtabs.js:67`), renders it in `<bdi>` beside the
observed addresses (`meshtabs.js:3056`), and honestly
names the unset case (`meshtabs.js:70`). The mesh surface
honestly says applying a profile arms the agent's
automatic 120 s rollback and offers Confirm (keep) and
Rollback now (`mesh.js:104-105`, `1566-1568`,
`2028-2037`), and turning an engine's desired flag off
is what makes the agent delete the engine, its files, and
its settings (`meshtabs.js:3197-3198`). Yet no surface
names the incumbent fact or engine displaced, the
challenger's authority beyond the operator's click, what
notice the affected tunnels received, what was lost, or
what restoration restores, so overridden, pushed,
deleted, rolled back, and preemption-unknown are one
label apart and an override reads as a declared
preemption.

Work and run contention is the fourth dialect, a second
run refused or queued by a busy flag. The benchmark
wizard honestly says only the authenticated pair-run POST
can allocate work and history reads are inert
(`app.js:9764-9765`), and setup surfaces honestly disable
their actions while busy (`app.js:1943-1948`). Yet no
surface names the incumbent run, whether a challenger
run may preempt it, what priority or safety rule would
allow that, what notice or grace the incumbent gets, what
partial work is lost, or whether the displaced run is
requeued or restored, so running, busy, refused,
displaced, and preemption-unknown are one disabled button
apart and contention reads as a preemption rule.
`title=` appears 113 times across the checked files.

## 3. The preemption contract

- **Preemption must earn its authority.** A subject is
  presented as displaced only at a strength that names a
  real, Backend-published incumbent, challenger, subject,
  resource, basis, and priority, scope, notice, grace,
  loss, and closure rules, and a manager verdict records
  why that variant, rather than a priority number, an
  override label, a conflict toast, a busy flag, or direct
  labelling, carries the meaning. Preemption never creates
  a priority, a grace period, a compensation, or an
  eligibility Backend did not publish, never displaces by
  silence, delay, or repeated non-use, and never extends
  one displacement to a neighbouring route, port, share,
  engine, or run, never substitutes for a heading, caption,
  or empty state, and operational status is never carried
  by a silent push or refresh alone. Presenting a refusal
  as a displacement, a failure as a preemption, a queued
  challenger as the new incumbent, and an unknown
  incumbent as nobody are forbidden.
- **One family, named variants, declared semantics.**
  Preemption is exactly one of: route preemption (a named
  incumbent server or link displaced by a named challenger
  against its priority, health evidence, notice, grace,
  and restoration consequences); port preemption (a named
  incumbent port owner displaced by a named challenger
  against its basis, notice, and conflict and restoration
  consequences); fact preemption (a named observed fact
  displaced by a named operator override against its
  authority, verification, and restoration consequences);
  desired-state preemption (a named running engine,
  profile, or state displaced by a named desired state
  against its push, rollback-window, loss, and restoration
  consequences); work preemption (a named incumbent run or
  operation displaced by a named challenger against what
  partial work is lost, requeued, or restored); or no
  preemption, declared as such (incumbent unknown, in
  words). Each variant states its incumbent, challenger,
  subject, resource, basis, priority, scope, notice,
  grace, and closure in the same declaration and is never
  a second toast, badge, or refresh button in preemption
  clothing.
- **Incumbent, challenger, displaced, and
  preemption-unknown are four facts.** A holder still in
  place, a challenger waiting or refused, a holder actually
  displaced before its natural end, and a holder whose
  displacement was never published are each named in words
  and never collapsed into one dash, zero, pill, dot,
  toast, or absence. Refused, queued, draining, grace,
  compensated, requeued, restored, superseded, expired,
  closed, shared, and unreported are distinct further
  facts, preemption is never dressed as safe or as failed
  without the published rule, and preemption never masks
  down, cut, expired, revoked, or not-serving — those facts
  are named beside it.
- **One subject, one preemption rule.** The same subject
  keeps one declared incumbent, challenger, resource,
  basis, priority, and scope rule on card, table, chart,
  meter, tooltip, and copied report, or the difference is a
  declared variant with its rule named in words where the
  values are compared. A priority number beside a takeover
  judged as a displacement, an override beside the fact it
  displaced never named, a conflict beside its incumbent,
  and an incumbent named on one surface and reversed on
  another are forbidden without that declaration; `title`
  alone is never the preemption.
- **Preemption is a Backend fact, and says so.** An
  incumbent, challenger, resource, basis, priority, scope,
  notice, grace, loss, and closure outcome run on the exact
  Backend-published basis, never on a browser timer, a
  string comparison of loaded reports, a source enum the
  browser maps to a friendlier word, or a fallback
  incumbent, and the surface names that basis — and what
  failing, recovering, pushing, confirming, rolling back,
  starting, cancelling, or deleting the subject does to the
  displacement — in words where a displaced label could
  appear to contradict the evidence. Incumbents, challengers,
  resources, bases, priorities, scopes, notices, and graces
  are Backend facts and are never decided by a browser
  percent, a meter width, or a refresh habit.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable incumbent, challenger, resource,
  basis, priority, scope, notice, grace, or preemption
  outcome is named in words and never a bare dash, a hidden
  hint, an empty plan, an incumbent the browser supplies, or
  a silently swallowed fetch; a failed preemption read names
  the failure, which part of the basis still stands, and the
  retry, and never leaves a stale verdict dressed as
  current. State text follows the single copy system in
  section 7.
- **One presentation pattern per variant.** Each variant
  declares one pattern — route surface with incumbent,
  challenger, and restoration consequences reachable, port
  surface with incumbent owner and refusal or displacement
  declared, fact surface with observed and override values
  and restoration declared, desired-state surface with
  incumbent state and rollback consequence reachable, or
  work surface with incumbent run and loss and requeue
  reachable — with its keyboard model stated once; the same
  subject is never displaced on one surface, merely refused
  on another, and absent on a third without a verdict
  recording why. Acting on a preemption states whether it
  displaces, refuses, queues, drains, compensates, requeues,
  restores, closes, or deletes, what evidence it re-reads,
  and what stop and rollback do to the basis, before the
  operator commits; a destructive displacement or closure
  confirms with focus on Cancel and names the incumbent it
  ends.
- **Preemption is a promise kept in words.** An incumbent,
  challenger, resource, basis, priority, or scope is never
  changed without the old and new rules both named in words
  before the change; a partial displacement names which
  subjects were displaced and which were not, an empty or
  invalid preemption field is refused in words, never parsed
  as no incumbent, unlimited priority, off, or a default,
  and a refused, restored, or closed preemption is a named
  state, never a silent absence. Declared preemption is part
  of the value: card, table, chart, meter, and copied report
  carry one subject under one declared preemption rule, and
  preemption never turns a preemption-unknown basis into a
  verdict or a pending confirmation into a declared basis.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published incumbent, challenger, subject,
  resource, basis, priority, scope, and state; route
  preemption names its incumbent and restoration, port
  preemption its incumbent owner and refusal, fact preemption
  its observed value and override, desired-state preemption
  its incumbent state and rollback rule, and work preemption
  its incumbent run and loss, and a secret beside a
  preemption-bearing surface is never preemption text.
  Preemption is never auto-corrected by a decision; forcing a
  displacement, refusal, restoration, or closure is a
  separate, confirmed operator action on the exact subject
  and resource.
- **Type and colour come from tokens only.** Preemption text
  is set from the declared token at or above the 12px floor,
  selected geometry comes from spacing tokens, and literal
  sizes are closed. Incumbent, challenger, displaced,
  preemption-unknown, warning, and critical states are never
  carried by accent colour, badge, dot, ring, glyph, or
  disabled styling alone; the state reads in words and in its
  pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical preemption values stay one
  token isolated in `<bdi>` under Q4, incumbent and basis
  words stay with them, and no mirroring reverses incumbent
  and challenger, giver and receiver, before and after,
  numerator and denominator, Iran and foreign, inside and
  outside the tunnel, or download and upload. Fixed agent
  order under D4 is never re-sorted by a preemption state.
- **Preemption keeps its identity and actions.** Each
  preemption-bearing subject or verdict names its subject in
  words, its incumbent, challenger, resource, basis, and
  priority are stated beside it and never by colour or glyph
  alone, and any action inside or beside a preemption-bearing
  surface is a real control keeping the 32px fine-pointer and
  44px touch floors. No preemption option, subject, resource,
  or rollback path is reachable only by hover or `title`.
- **Size and survival are declared.** A preemption-bearing
  subject wraps with its surface without clipping subject,
  incumbent, challenger, resource, basis, priority, scope,
  notice, grace, closure, consequence, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page into
  horizontal scroll, and a truncating preemption surface is a
  named variant with a keyboard-reachable path to the full
  declaration, never an omitted row alone. In forced-colors,
  preemption identity and state survive in system colours and
  words; under reduced-motion, a preemption-bearing word still
  updates in words without moving content or implying a basis
  that has not been accepted.

## 4. Proposal gate

Every preemption change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
priority number, an override label, a conflict toast, a busy
flag, or direct labelling cannot carry the meaning as well;
the preemption identity, incumbent, challenger, subject,
resource, basis, priority, scope, notice, grace, loss,
closure, and coverage semantics as published by Backend,
including what happens on failure, pending, partial
displacement, refusal, grace expiry, confirmation expiry,
rollback, and re-measurement and when the preemption takes
effect; the variant and its presentation pattern and
incumbent/challenger/displaced/preemption-unknown rule; the
surfaces and sections affected; the preemption and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; preemption wording in FA and
EN; truncation, wrap, and scroll behaviour; direction
behaviour in FA/RTL and EN/LTR; the executing and accepting
owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A record
missing any field is returned, not accepted. Repurposing
preemption to fake a declared basis, hide a loss, overwrite a
basis silently, spend a grace or confirmation window silently,
displace a value, or carry state is forbidden. No data, state,
rule, or effect is invented here; an unproven preemption stays
unbuilt. A proposal without a manager verdict changes nothing
and receives no credit; a pending pull request never moves a
tally.

## 5. Preemption proof, every change

Proof is per surface, never per preemption in isolation, in FA
and EN, light and dark.

- Every preemption actually takes effect with its declared
  variant and semantics: the declared incumbent, challenger,
  subject, resource, basis, and priority are present at that
  call site, verified in the rendered layout, not assumed from
  the control name.
- The preemption is announced with its subject and scope;
  incumbent, challenger, displaced, and preemption-unknown read
  in words, and empty, loading, and failed states are named,
  never an exact value, a bare dash, a bare question mark, a
  supplied zero, a hidden hint, or a silently swallowed read.
- Boundary cases are proven at the boundary: subjects at
  declaration, at refusal, at grace expiry, at restoration,
  and across preemption render the declared state, verdict,
  and label, a displaced claim follows exactly the declared
  rule, a partial displacement names every subject's outcome,
  confirmation expiry rolls back in words, a failed read names
  which part of the basis still stands, and one subject keeps
  one preemption rule wherever it is compared.
- Visual, DOM, tab, and assistive order agree in both plans;
  the value and its words stay together, and no
  incumbent/challenger, giver/receiver, sent/received,
  numerator/denominator, or download/upload pair is silently
  reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, incumbent,
  challenger, resource, basis, priority, scope, notice, grace,
  closure, consequence, or action control is hidden, clipped,
  or pushed into page horizontal scroll, and actions keep the
  32/44 floors.
- Subject identity and state read from words beside the
  preemption; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; preemption controls are
  reachable by keyboard with effect announced, a destructive
  displacement or closure confirms with focus on Cancel, and a
  preemption change never strands focus or removes its result.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion,
  preemption-bearing updates still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never preemption acceptance, and code reading alone
never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, presentation pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared preemption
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
  of 62 keys are wired today. Preemption state and empty text
  follow the same rule; no preemption or scope word is baked
  into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. A displaced subject
  inside that drawer follows this process, and closing the
  drawer returns focus to the invoking action. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No preemption change waives either gate; a
  destructive action beside a preemption-bearing surface still
  confirms with focus on Cancel, and a busy action still
  announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale-evidence threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no preemption
  labels a surface fresh, stale, online, or offline from an
  invented comparison, and no bulk-selection preemption pattern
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
one preemption score. A preemption change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
subject, incumbent, challenger, resource, basis, priority,
scope, notice, grace, closure, and identity in words, C4
preemption, loss, consequence, and named states stated, C5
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
the only pass; family and semantics, incumbent and basis and
identity, preemption and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one
meaning carries failover, port-conflict, override and
desired-state, and work-contention dialects with no declared
incumbent, challenger, resource, basis, priority, scope,
notice, grace, or closure, a takeover hint with no displaced
incumbent beside it, a conflict refusal with no displacement
rule beside it, an override with no displaced fact beside the
result, and unreported counterparts rendered as the same
absence as no incumbent, with unknown, loading, and failed
collapsed into dashes, absence, fallback incumbents, or
swallowed reads and no forced-colors layer, while both P0
gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance, compliance,
or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| PRM1 | Manager verdict adopting this preemption process | Manager, UI/UX |
| PRM2 | One preemption family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| PRM3 | Subject, incumbent, challenger, resource, basis, priority, scope, notice, grace, and closure declared for every variant, FA and EN | Frontend #1, Backend |
| PRM4 | Subject identity, incumbent, and basis in words beside the preemption-bearing form, never a bare number or toast | Frontend #1, QA |
| PRM5 | Unknown, loading, and failed preemption states named | Frontend #2, Backend |
| PRM6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| PRM7 | One presentation pattern per variant, state, focus survival | Frontend #1, QA |
| PRM8 | Preemption state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| PRM9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| PRM10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next failover, port, override,
desired-state, or benchmark-work change so variant, subject,
incumbent, challenger, resource, basis, priority, scope,
notice, and grace apply from the start. It takes its exact
place after a fresh manager verdict; the design-docs index
update remains last, after a recount.
