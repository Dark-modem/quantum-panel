# Reservation process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (reservation presentation,
naming, reservation variants, holder/subject/resource/
amount/purpose/start/expiry/release presentation, keyboard
and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`. This
document governs reservation itself: a named resource,
amount, name, port, slot, capacity share, quota share, or
unit of work held aside for a named holder and purpose
before it is used — carrier ports held apart from allocated
and observed ports, pool capacity held as headroom before
connections consume it, volume held under a quota before
traffic spends it, a tunnel held for one topology rather
than offered to another, and benchmark work held for one
pair run rather than allocated twice. It is distinct from
allocation, which governs actual assignment or use; from
capacity, which governs how much exists in total; from
quota and limit, which govern a ceiling; from assignment,
which governs which subject belongs where; from custody,
which governs who holds a thing and its duty of care; from
nonwaiver, which governs rights preserved beside an act;
from scheduling, which governs when work runs; and from a
reserved word, a busy flag, a pool size, an unassigned
bucket, or a skipped port, none of which by itself states
a reservation. Reservation governs the holding itself: the
holder and its authority, the subject, the resource and
amount held, the purpose, what is excluded while it is
held, scope and limits, conditions, start and expiry,
evidence, conflict and preemption, consumption, release,
cancellation, expiry, and closure. A held resource is not
yet used, an allocated resource is no longer merely held,
an observed resource was never held by that observation,
and silence, delay, or repeated non-use never releases a
reservation by itself; that judgement is published, never
assumed. It changes no surface, implements nothing,
reserves no resource, and claims no sign-off. Open pull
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
| Reservation presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared reservation treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Reservation identity, holder, subject, resource, amount, purpose, exclusion, basis, scope, expiry, conflict, preemption, consumption, release, closure, retention, and eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner holds a resource for itself on its own say-so,
and no owner treats another owner's silence as release.
QA only verifies and does not own a fix. UI/UX does not
implement panel code unless a manager task explicitly
expands scope. Backend publishes the holder, the subject,
the resource and amount held, the purpose, and the basis,
scope, expiry, conflict, and closure rules; UI/UX states
how held, allocated, observed, released, refused, and
reservation-unknown are presented, named, and reached.
Neither may invent the other's half: reservation never
states a holder, an amount, a purpose, or an expiry
Backend did not publish, and no surface presents a pool
size, a quota ceiling, an assignment, or a busy flag as a
declared holding in a way another surface contradicts. A
secret beside a reservation-bearing surface is never
reservation text, and no credential, token, or private
key is ever rendered to prove what was held.

## 2. Reservation on merged `dev` today

No reservation component ships, and holding is rebuilt
surface by surface from competing dialects. Across the
nine panel script, markup, and style files checked on
merged `dev`, `reservation` and `booking` and `booked`
and `allocation` appear zero times, while `reserve`
appears 15, `reserved` 8, `reserving` 1, `allocate` 10,
`assigned` 12, `slot` 14, `capacity` 9, `quota` 33, and
`forced-colors` zero. Whether a word means a declared
holding, a port set aside by rule, a pool size, a volume
ceiling, a tunnel belonging to a topology, or work a run
may start is carried by adjacency and a local label, and
no surface names holder, subject, resource, amount,
purpose, exclusion, basis, scope, start, expiry, evidence,
conflict, consumption, release, and closure together
beside the subject.

Port reservation is the fullest grammar, three states
named and still local, holding reduced to a bare pill.
The topology ports surface honestly separates "Allocated
by panel", "Reserved", and "Observed on the host"
(`mesh.js:150-152`), renders allocated ports with purpose
and owner key in a `title` (`mesh.js:1939-1941`), renders
reserved ports as bare dim pills with no holder, purpose,
or expiry (`mesh.js:1942-1946`), and honestly says the
panel allocates carrier ports and refuses conflicts
(`mesh.js:152`). Yet no surface names who each reserved
port is held for, under what rule, from when, until when,
what may preempt it, or what releases it, and an empty
reserved list and an unreported reserved list are the
same muted "none" (`mesh.js:1934`, `1946`), so held,
released, and reservation-unknown are one pill apart and
a reserved label reads as a declared holding. The rescue
copy honestly says a port was "Skipped (busy or
reserved)" (`app.js:1072`), collapsing busy and held into
one reason with no holder beside it.

Capacity reservation is the second dialect, headroom
reduced to pool numbers. The performance surface honestly
names pool count and a server-side maximum described as
work-connection headroom, always at least 1.5 times pool
count (`index.html:2720-2722`), honestly offers "Save &
Apply Capacity" (`index.html:2727`), and honestly says
pool sizes were saved and the tunnel restarted with them
(`app.js:6055-6056`), while auto pool honestly says the
pool is resized automatically every minute
(`app.js:6042`). Yet no surface names what share of that
headroom is held for which tunnel, holder, or purpose,
what is excluded while it is held, when the holding
expires, or what a restart releases, so held, merely
configured, and reservation-unknown are one number apart
and a maximum reads as a reservation. A pool the operator
sized, a pool auto-resizing under load, and headroom no
one may use are the same grammar.

Quota reservation is the third dialect, a volume ceiling
read as a held share. The limits surface honestly names
volume as download and upload together, offers Unlimited
or Limit, and takes a GB amount (`index.html:3582-3586`),
honestly distinguishes unlimited, cut when volume is used
up, 90 percent used, no tunnel to it now, and limited
(`app.js:8692-8696`), and honestly offers monthly or
manual reset (`index.html:3590-3592`). Yet no surface
names who the volume is held for before traffic spends
it, whether unused volume is held, released, or lost at
reset, what other subject is excluded by the holding, or
when a partly used share expires, so held, merely capped,
and reservation-unknown are one meter apart and a ceiling
reads as a declared reservation. An unlimited rule, a
limit no traffic has touched, and a share another tunnel
cannot spend are the same grammar.

Assignment and work reservation is the fourth dialect, a
tunnel or a run held by belonging or by a busy flag. The
topology surface honestly shows tunnels assigned to a
server pair plus unassigned ones still waiting for a
topology to attach them (`topology.js:583-589`), honestly
offers only truly unassigned tunnels in the attach picker
(`topology.js:919-922`, `2229-2230`), and honestly refuses
to invent state for an inventory id it does not hold,
naming it unverified (`topology.js:1503-1506`). The
benchmark wizard honestly says only the authenticated
pair-run POST can allocate work and history reads are
inert (`app.js:9764-9765`). Yet no surface names who an
assigned tunnel is held for, whether assignment excludes
every other topology until release, when that holding
expires, who holds benchmark work between picking a pair
and starting the run, or what a second run is refused,
so held, assigned, busy, and reservation-unknown are one
bucket apart and belonging reads as a reservation.
`title=` appears 113 times across the checked files.

## 3. The reservation contract

- **Reservation must earn its authority.** A subject is
  presented as held only at a strength that names a real,
  Backend-published holder, subject, resource, amount,
  purpose, exclusion, and basis, scope, expiry, conflict,
  and closure rules, and a manager verdict records why
  that variant, rather than a reserved pill, a pool size,
  a quota ceiling, an assignment bucket, or direct
  labelling, carries the meaning. Reservation never
  creates a resource, an amount, a holder, or an
  eligibility Backend did not publish, never releases by
  silence, delay, or repeated non-use, and never extends
  one holding to a neighbouring port, share, tunnel, or
  run, never substitutes for a heading, caption, or empty
  state, and operational status is never carried by a
  silent push or refresh alone. Presenting a shared
  holding as a sole holding, a ceiling as a held share,
  headroom as a declared reservation, and an unknown
  holder as this panel are forbidden.
- **One family, named variants, declared semantics.**
  Reservation is exactly one of: port reservation (a
  named port and protocol against its holder, purpose,
  exclusion, and conflict and release consequences);
  capacity reservation (a named pool or headroom share
  against its holder, amount, purpose, and restart and
  resize consequences); quota reservation (a named volume
  or rate share against its holder, amount, reset rule,
  and unused-share consequence); assignment reservation
  (a named tunnel, agent, or subject held for one
  topology or purpose against what every other claimant
  is refused); work reservation (a named benchmark or
  operation unit held for one run against what a second
  run is refused); or no reservation, declared as such
  (holder unknown, in words). Each variant states its
  holder, subject, resource, amount, purpose, exclusion,
  basis, scope, start, expiry, and closure in the same
  declaration and is never a second toast, badge, or
  refresh button in reservation clothing.
- **Held, allocated, observed, and reservation-unknown
  are four facts.** A resource held aside for a named
  holder, a resource actually assigned or in use, a
  resource merely observed on a host, and a resource
  whose holder or holding was never published are each
  named in words and never collapsed into one dash, zero,
  pill, dot, toast, or absence. Refused, conflicted,
  preempted, consumed, released, cancelled, expired,
  closed, shared, superseded, and unreported are distinct
  further facts, reservation is never dressed as safe or
  as failed without the published rule, and reservation
  never masks down, cut, expired, revoked, or not-serving
  — those facts are named beside it.
- **One subject, one reservation rule.** The same subject
  keeps one declared holder, resource, amount, purpose,
  exclusion, and scope rule on card, table, chart, meter,
  tooltip, and copied report, or the difference is a
  declared variant with its rule named in words where the
  values are compared. A reserved pill beside an owner
  key judged as a holding, headroom beside an amount
  never named, a ceiling beside its held share, and a
  holder named on one surface and reversed on another are
  forbidden without that declaration; `title` alone is
  never the reservation.
- **Reservation is a Backend fact, and says so.** A
  holder, resource, amount, purpose, exclusion, and basis,
  scope, expiry, conflict, and closure outcome run on the
  exact Backend-published basis, never on a browser
  timer, a string comparison of loaded reports, a source
  enum the browser maps to a friendlier word, or a
  fallback holder, and the surface names that basis — and
  what allocating, observing, restarting, resetting,
  attaching, detaching, starting, cancelling, or deleting
  the subject does to the holding — in words where a held
  label could appear to contradict the evidence. Holders,
  resources, amounts, purposes, exclusions, bases, scopes,
  and expiries are Backend facts and are never decided by
  a browser percent, a meter width, or a refresh habit.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable holder, resource, amount,
  purpose, exclusion, basis, scope, or reservation
  outcome is named in words and never a bare dash, a
  hidden hint, an empty plan, a holder the browser
  supplies, or a silently swallowed fetch; a failed
  reservation read names the failure, which part of the
  basis still stands, and the retry, and never leaves a
  stale verdict dressed as current. State text follows
  the single copy system in section 7.
- **One presentation pattern per variant.** Each variant
  declares one pattern — port surface with holder and
  conflict and release consequences reachable, capacity
  surface with held share and restart consequence
  declared, quota surface with held share and reset
  consequence declared, assignment surface with holder
  and refusal reachable, or work surface with holder and
  second-run refusal reachable — with its keyboard model
  stated once; the same subject is never held on one
  surface, merely configured on another, and absent on a
  third without a verdict recording why. Acting on a
  reservation states whether it holds, allocates,
  observes, consumes, releases, cancels, preempts,
  refuses, closes, or deletes, what evidence it re-reads,
  and what stop and rollback do to the basis, before the
  operator commits; a destructive release, preemption, or
  cancellation confirms with focus on Cancel and names
  the holding it ends.
- **Reservation is a promise kept in words.** A holder,
  resource, amount, purpose, exclusion, or scope is never
  changed without the old and new rules both named in
  words before the change; a partial holding names which
  subjects were held and which were not, an empty or
  invalid reservation field is refused in words, never
  parsed as released, unlimited, off, or a default, and
  an expired, preempted, or released reservation is a
  named state, never a silent absence. Declared
  reservation is part of the value: card, table, chart,
  meter, and copied report carry one subject under one
  declared reservation rule, and reservation never turns
  a reservation-unknown basis into a verdict or a pending
  confirmation into a declared basis.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published holder, subject, resource,
  amount, purpose, exclusion, basis, scope, and state;
  port reservation names its holder and consequences,
  capacity reservation its held share and restart rule,
  quota reservation its held share and reset rule,
  assignment reservation its holder and refusal, and work
  reservation its holder and second-run refusal, and a
  secret beside a reservation-bearing surface is never
  reservation text. Reservation is never auto-corrected
  by a decision; forcing a holding, release, preemption,
  or closure is a separate, confirmed operator action on
  the exact subject and amount.
- **Type and colour come from tokens only.** Reservation
  text is set from the declared token at or above the
  12px floor, selected geometry comes from spacing
  tokens, and literal sizes are closed. Held, allocated,
  observed, reservation-unknown, warning, and critical
  states are never carried by accent colour, badge, dot,
  ring, glyph, or disabled styling alone; the state reads
  in words and in its pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree
  in FA/RTL and EN/LTR; technical reservation values stay
  one token isolated in `<bdi>` under Q4, holder and
  basis words stay with them, and no mirroring reverses
  holder and subject, giver and receiver, before and
  after, numerator and denominator, Iran and foreign,
  inside and outside the tunnel, or download and upload.
  Fixed agent order under D4 is never re-sorted by a
  reservation state.
- **Reservation keeps its identity and actions.** Each
  reservation-bearing subject or verdict names its subject
  in words, its holder, resource, amount, purpose, and
  basis are stated beside it and never by colour or glyph
  alone, and any action inside or beside a
  reservation-bearing surface is a real control keeping
  the 32px fine-pointer and 44px touch floors. No
  reservation option, subject, amount, or rollback path
  is reachable only by hover or `title`.
- **Size and survival are declared.** A
  reservation-bearing subject wraps with its surface
  without clipping subject, holder, resource, amount,
  purpose, exclusion, basis, scope, start, expiry,
  closure, consequence, or actions at 1440/1024/768/375
  and 200% zoom, never pushes the page into horizontal
  scroll, and a truncating reservation surface is a named
  variant with a keyboard-reachable path to the full
  declaration, never an omitted row alone. In
  forced-colors, reservation identity and state survive
  in system colours and words; under reduced-motion, a
  reservation-bearing word still updates in words without
  moving content or implying a basis that has not been
  accepted.

## 4. Proposal gate

Every reservation change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
reserved pill, a pool size, a quota ceiling, an assignment
bucket, or direct labelling cannot carry the meaning as
well; the reservation identity, holder, subject, resource,
amount, purpose, exclusion, basis, scope, start, expiry,
conflict, closure, and coverage semantics as published by
Backend, including what happens on failure, pending,
partial holding, conflict, preemption, confirmation
expiry, rollback, and re-measurement and when the
reservation takes effect; the variant and its presentation
pattern and held/allocated/observed/reservation-unknown
rule; the surfaces and sections affected; the reservation
and call-site denominator counted on merged `dev` before
the change, script-injected markup included; reservation
wording in FA and EN; truncation, wrap, and scroll
behaviour; direction behaviour in FA/RTL and EN/LTR; the
executing and accepting owners; the single denominator
that will move; and the rollback, which is the exact merge
commit to revert. A record missing any field is returned,
not accepted. Repurposing reservation to fake a declared
basis, hide an amount, overwrite a basis silently, spend a
confirmation window silently, hold a value, or carry state
is forbidden. No data, state, rule, or effect is invented
here; an unproven reservation stays unbuilt. A proposal
without a manager verdict changes nothing and receives no
credit; a pending pull request never moves a tally.

## 5. Reservation proof, every change

Proof is per surface, never per reservation in isolation,
in FA and EN, light and dark.

- Every reservation actually takes effect with its
  declared variant and semantics: the declared holder,
  subject, resource, amount, purpose, exclusion, and
  basis are present at that call site, verified in the
  rendered layout, not assumed from the control name.
- The reservation is announced with its subject and
  scope; held, allocated, observed, and
  reservation-unknown read in words, and empty, loading,
  and failed states are named, never an exact value, a
  bare dash, a bare question mark, a supplied zero, a
  hidden hint, or a silently swallowed read.
- Boundary cases are proven at the boundary: subjects at
  declaration, at refusal, at conflict, at expiry, and
  across reservation render the declared state, verdict,
  and label, a held claim follows exactly the declared
  rule, a partial holding names every subject's outcome,
  confirmation expiry rolls back in words, a failed read
  names which part of the basis still stands, and one
  subject keeps one reservation rule wherever it is
  compared.
- Visual, DOM, tab, and assistive order agree in both
  plans; the value and its words stay together, and no
  holder/subject, giver/receiver, sent/received,
  numerator/denominator, or download/upload pair is
  silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, holder,
  resource, amount, purpose, exclusion, basis, scope,
  start, expiry, closure, consequence, or action control
  is hidden, clipped, or pushed into page horizontal
  scroll, and actions keep the 32/44 floors.
- Subject identity and state read from words beside the
  reservation; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; reservation
  controls are reachable by keyboard with effect
  announced, a destructive release, preemption, or
  cancellation confirms with focus on Cancel, and a
  reservation change never strands focus or removes its
  result.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under
  reduced-motion, reservation-bearing updates still
  without moving content.

A surface that cannot be proven is recorded as unproven
with its owner and next step, never rounded up to a pass.
Green CI alone is never reservation acceptance, and code
reading alone never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals
   and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, presentation pattern, and state rule
   before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared
   reservation treatment and the pilot surface in one
   pull request per task branch, titled with name and
   role; Frontend #2 adopts in its own sections. Variant,
   semantics, effect, and parity change together, never
   the surface now and parity later.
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

- **SC9 — one copy system.** The 62 approved `state.*`
  keys and exact FA/EN text of #77 are the single basis
  for state text. No parallel system, synonymous key, or
  new hardcoded text may be created. Implementation wires
  the same 62 keys, adds `tuNoVitals` with the approved
  #200 text, and removes the 29 dead keys only after
  proof of no consumption, with tests. Frontend #1 and
  Frontend #2 execute in their own sections; UI/UX owns
  text and acceptance; QA verifies. Zero of 62 keys are
  wired today. Reservation state and empty text follow
  the same rule; no reservation or scope word is baked
  into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end
  detail drawer; the separate detail page is removed;
  dialog is only for confirmation or a limited form.
  Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and acceptance;
  QA verifies; Frontend #2 owns drawer connection only in
  its own sections. A held subject inside that drawer
  follows this process, and closing the drawer returns
  focus to the invoking action. This is a decision, not
  an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy`
  block acceptance in every section until closed with
  merged evidence. No reservation change waives either
  gate; a destructive action beside a
  reservation-bearing surface still confirms with focus
  on Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale-evidence threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no
  reservation labels a surface fresh, stale, online, or
  offline from an invented comparison, and no
  bulk-selection reservation pattern is introduced under
  D1.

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
into one reservation score. A reservation change names
the single denominator it moves; moving a tally requires
merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 subject, holder, resource, amount, purpose,
exclusion, basis, scope, start, expiry, closure, and
identity in words, C4 reservation, conflict, consequence,
and named states stated, C5 direction and values honest
in FA/RTL and EN/LTR, C6 keyboard, touch, RTL, and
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
Ownership is the only pass; family and semantics, holder
and basis and identity, reservation and named states,
direction, and keyboard/touch/RTL/forced-colors are
partial because one meaning carries port, capacity, quota,
and assignment and work dialects with no declared holder,
resource, amount, purpose, exclusion, basis, scope, start,
expiry, or closure, a reserved pill with no holder beside
it, headroom with no held share beside it, a quota ceiling
with no holder beside the result, and unreported
counterparts rendered as the same "none" as an empty list,
with unknown, loading, and failed collapsed into dashes,
absence, fallback holders, or swallowed reads and no
forced-colors layer, while both P0 gates and screenshot
evidence fail in every section. Screenshots are **0/108**;
no section acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| RSV1 | Manager verdict adopting this reservation process | Manager, UI/UX |
| RSV2 | One reservation family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| RSV3 | Subject, holder, resource, amount, purpose, exclusion, basis, scope, start, expiry, and closure declared for every variant, FA and EN | Frontend #1, Backend |
| RSV4 | Subject identity, holder, and basis in words beside the reservation-bearing form, never a bare pill or number | Frontend #1, QA |
| RSV5 | Unknown, loading, and failed reservation states named | Frontend #2, Backend |
| RSV6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| RSV7 | One presentation pattern per variant, state, focus survival | Frontend #1, QA |
| RSV8 | Reservation state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| RSV9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| RSV10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next port, capacity, quota,
assignment, or benchmark-work change so variant, subject,
holder, resource, amount, purpose, exclusion, basis,
scope, and expiry apply from the start. It takes its exact
place after a fresh manager verdict; the design-docs index
update remains last, after a recount.
