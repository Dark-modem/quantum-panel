# Reinstatement process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (reinstatement presentation,
naming, reinstatement variants, party-seeking-reinstatement/
reinstating-authority/subject/former-status/prior-loss/basis/
restoration-rule/probation/refusal presentation, keyboard and
touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`. This
document governs reinstatement itself: a party, agent,
engine, service, credential, or subject that lost its
former status, standing, rights, or role — by revocation,
disablement, purge, uninstall, expiry, or removal — having
that former status formally restored, in full or in part,
by a named authority under a published rule. It is
distinct from readmission, which governs being allowed
back into a place and need not restore former rights;
from eviction and preemption, which govern removal and
displacement; from revocation, which governs authority
withdrawn; from expiry, which governs a natural end;
from restore, which governs bringing back settings or
data; from rollback, which governs returning to a prior
version or profile; and from reconnect, re-enrolment, an
operator override, a desired-state push, or a reinstall,
none of which by itself states a reinstatement.
Reinstatement governs the restoration of status itself:
the party seeking reinstatement, the reinstating
authority, the subject and former status restored, the
prior loss of status, the basis and restoration rule,
scope and limits, notice, probation period, evidence,
what remains lost or unrestored, preservation, refusal,
and closure. Re-entry was not necessarily reinstatement,
a restored setting was not necessarily a restored
standing, a revoked agent is not reinstated by silence,
and delay, repeated attempts, or an unverified override
never restore former rights by themselves; that judgement
is published, never assumed. It changes no surface,
implements nothing, reinstates nothing, and claims no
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
| Reinstatement presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared reinstatement treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Reinstatement identity, party seeking reinstatement, reinstating authority, subject, former status, prior loss of status, basis, restoration rule, scope, notice, probation period, remaining loss, preservation, requeue, refusal, closure, retention, and restoration eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner reinstates a party seeking reinstatement on its own say-so, and no
owner treats another owner's silence as consent to
reinstate. QA only verifies and does not own a fix. UI/UX
does not implement panel code unless a manager task
explicitly expands scope. Backend publishes the party seeking reinstatement,
the reinstating authority, the subject and former status, and the basis,
restoration rule, scope, notice, probation period, loss, and closure rules;
UI/UX states how party seeking reinstatement, reinstating authority, reinstated,
refused and reinstatement-unknown are presented,
named, and reached. Neither may invent the other's half:
reinstatement never states a restoration rule, a probation period, a
preservation, or a reinstatement Backend did not publish,
and no surface presents a reconnect, a restore, a rollback,
an expiry, or a capacity limit as a declared reinstatement in a
way another surface contradicts. A secret beside a
reinstatement-bearing surface is never reinstatement text, and
no credential, token, or private key is ever rendered to
prove who reinstated whom.

## 2. Reinstatement on merged `dev` today

No reinstatement component ships, and restoration of
former status is rebuilt surface by surface from
competing dialects. Across the twenty-one panel script,
markup, and style files checked on merged `dev`,
`reinstat`, `reinstate`, `reinstated`, and `rehabilitat`
appear zero times, while `restore` appears 107,
`revoked` 25, `disabled` 448, `override` 20, `desired`
9, and `forced-colors` zero. Whether a word means a
declared reinstatement, a mere re-entry, a restored
setting, a rolled-back version, a fresh enrolment, or a
permanent refusal is carried by adjacency and a local
label, and no surface names party seeking reinstatement,
reinstating authority, subject, former status, prior loss
of status, basis, restoration rule, scope, notice,
probation period, evidence, remaining loss, preservation,
refusal, and closure together beside the subject.

Agent status is the first dialect, permanent loss named
and any restoration of standing left unstated. The agents
surface honestly says revoked agents can never connect
again (`app.js:642`), and the mesh surface honestly
labels an operator override as unverified
(`meshtabs.js:67`, rendered in `<bdi>` at
`meshtabs.js:3056`). Yet no surface names whether a
disabled, removed, or overridden agent can ever regain
its former standing, who the reinstating authority would
be, what probation or evidence would apply, or which
rights would remain unrestored, so revoked, disabled,
overridden, reinstated, and reinstatement-unknown are one
label apart and an unverified override reads as a
declared reinstatement.

Credential standing is the second dialect, kept
predecessors named and restored rights left local. The
certificate surface honestly names an 825-day issuing
authority (`app.js:726`) and a previous certificate kept
as backup (`app.js:727`), a token surface honestly shows
"Contents — Read-only" in `<bdi>` (`index.html:3215`),
and permission failures honestly collapse to "Permission
insufficient" (`app.js:4947`). Yet no surface names
whether a replaced, expired, or narrowed credential
regains its former scope, who reinstates it, or what
remains unrestored, so kept, replaced, narrowed,
reinstated, and reinstatement-unknown are one absence
apart.

Engine and service standing is the third dialect,
removal named in full and its reinstatement basis left
unstated. The Bagher surface honestly confirms that
purge stops and removes all Bagher systemd services,
deletes units, removes generated configs, clears
firewall rules, resets the tunnel, and preserves the SSH
keypair (`app.js:10766`), and the engine surface
honestly says uninstall stops the engine and deletes its
files and settings on that agent
(`meshtabs.js:157-159`), because turning the desired
flag off makes the agent delete the engine, its files,
and its settings (`meshtabs.js:3197-3198`). Yet no
surface names what a later reinstall reinstates to its
former standing, what was preserved beyond the named
keypair, what remains lost, or who reinstates the engine,
so purged, uninstalled, desired-off, reinstalled,
reinstated, and reinstatement-unknown are one confirm
apart and a reinstall reads as a declared reinstatement.

Restore and rollback are the fourth dialect, settings
and versions returned and restored standing left
unstated. The update surface honestly says the previous
binary is kept for rollback and restored if the new
panel does not start (`app.js:5298-5299`), the mesh
surface honestly arms a 120-second rollback with Confirm
keep and Rollback now (`mesh.js:104-107`), and network
settings honestly offer Restore Previous Settings
(`index.html:1936`, `1940`). Yet no surface names which
party, if any, regains its former status by that return,
what restoration rule or evidence governs it, or what
loss remains after the old settings or binary come back,
so restored, rolled back, reconnected, reinstated, and
reinstatement-unknown are one absence apart and a restore
label reads as a reinstatement rule. `title=` appears 117
times across the checked files.

## 3. The reinstatement contract

- **Reinstatement must earn its authority.** A subject is
  presented as reinstated only at a strength that names a
  real, Backend-published party seeking reinstatement, reinstating authority, subject,
  former status, prior loss of status, basis, and restoration rule,
  scope, notice, probation period, remaining loss, and
  closure rules, and a manager verdict records
  why that variant, rather than a reconnect, a restore
  label, a rollback label, a capacity limit, or direct
  labelling, carries the meaning. Reinstatement never creates
  a restoration rule, a probation period, a preservation, or an
  restoration eligibility Backend did not publish, never reinstates by
  silence, delay, or repeated attempts, and never extends
  one reinstatement to a neighbouring connection, session, cache entry,
  engine, or record, never substitutes for a heading, caption,
  or empty state, and operational status is never carried
  by a silent push or refresh alone. Presenting a reconnect
  as a reinstatement, a restore as a reinstatement, a queued
  party seeking reinstatement as already reinstated, and an unknown
  party seeking reinstatement as nobody are forbidden.
- **One family, named variants, declared semantics.**
  Reinstatement is exactly one of: agent reinstatement (a named agent or
  party regaining its former standing after disablement,
  removal, or override, against its prior loss of status,
  restoration rule, notice, probation period, remaining
  loss, and refusal consequences, with revoked permanent
  refusal declared apart); credential reinstatement (a
  named credential regaining its former scope after
  replacement, expiry, or narrowing, against its
  reinstating authority, notice, remaining loss, and
  refusal consequences); engine reinstatement (a named
  engine or service regaining its former standing after
  purge or uninstall, against its basis, preservation,
  remaining loss, and refusal consequences); record
  reinstatement (a named record or subject regaining its
  former status after clearing or deletion, against its
  restoration rule, evidence loss, preservation, and
  refusal consequences); or no reinstatement,
  declared as such (party seeking reinstatement unknown, in words). Each
  variant states its party seeking reinstatement, reinstating authority, subject, former status,
  basis, restoration rule, scope, notice, probation period, and closure
  in the same declaration and is never a second toast,
  badge, or refresh button in reinstatement clothing.
- **Party seeking reinstatement, reinstating authority, reinstated, and
  reinstatement-unknown are four facts.** A party still out,
  an reinstating authority yet to decide, a party actually reinstated
  back into its former status, and a party whose reinstatement was
  never published are each named in words
  and never collapsed into one dash, zero, pill, dot,
  toast, or absence. Refused, queued, waiting,
  preserved, requeued, reinstated, superseded, expired,
  closed, shared, and unreported are distinct further
  facts, reinstatement is never dressed as safe or as failed
  without the published rule, and reinstatement never masks
  down, cut, expired, revoked, or not-serving — those facts
  are named beside it.
- **One subject, one reinstatement rule.** The same subject
  keeps one declared party seeking reinstatement, reinstating authority, former status,
  basis, restoration rule, and scope rule on card, table, chart,
  meter, tooltip, and copied report, or the difference is a
  declared variant with its rule named in words where the
  values are compared. A capacity limit beside a refused entry
  judged as a reinstatement, a purge beside the seeking reinstatement
  party it later reinstates never named, an expiry beside
  its party seeking reinstatement,
  and a party seeking reinstatement named on one surface and reversed on
  another are forbidden without that declaration; `title`
  alone is never the reinstatement.
- **Reinstatement is a Backend fact, and says so.** A
  party seeking reinstatement, reinstating authority, former status, basis, restoration rule, scope,
  notice, probation period, loss, and closure outcome run on the exact
  Backend-published basis, never on a browser timer, a
  string comparison of loaded reports, a source enum the
  browser maps to a friendlier word, or a fallback
  party seeking reinstatement, and the surface names that basis — and what
  filling, expiring, revoking, purging, clearing,
  confirming, rolling back, restoring, reconnecting,
  starting, cancelling, or deleting the subject does to the
  reinstatement — in words where a reinstated label could
  appear to contradict the evidence. Returning parties, reinstating authoritys,
  former statuss, bases, priorities, scopes, notices, and probation periods
  are Backend facts and are never decided by a browser
  percent, a meter width, or a refresh habit.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable party seeking reinstatement, reinstating authority, former status,
  basis, restoration rule, scope, notice, probation period, or reinstatement
  outcome is named in words and never a bare dash, a hidden
  hint, an empty plan, a party seeking reinstatement the browser supplies, or
  a silently swallowed fetch; a failed reinstatement read names
  the failure, which part of the basis still stands, and the
  retry, and never leaves a stale verdict dressed as
  current. State text follows the single copy system in
  section 7.
- **One presentation pattern per variant.** Each variant
  declares one pattern — capacity surface with party seeking reinstatement,
  limit, prior refusal, and refusal consequences reachable,
  session surface with party seeking reinstatement and expiry or
  revocation declared apart, engine surface with seeking reinstatement
  party, preservation, and remaining loss declared, or
  record surface with entry seeking reinstatement, evidence loss, and
  refusal reachable — with its
  keyboard model stated once; the same subject is never
  reinstated on one surface, merely expired on another, and
  absent on a third without a verdict recording why.
  Acting on a reinstatement states whether it reinstates, refuses,
  queues, preserves, requeues, closes, or deletes, what evidence it re-reads, and what stop and
  rollback do to the basis, before the operator commits; a
  destructive refusal or closure confirms with focus on
  Cancel and names the party seeking reinstatement it keeps out.
- **Reinstatement is a promise kept in words.** A party seeking reinstatement,
  reinstating authority, former status, basis, restoration rule, or scope is never
  changed without the old and new rules both named in words
  before the change; a partial reinstatement names which
  subjects were reinstated and which were not, an empty or
  invalid reinstatement field is refused in words, never parsed
  as no party seeking reinstatement, unlimited restoration rule, off, or a default,
  and a refused, reinstated, or closed reinstatement is a named
  state, never a silent absence. Declared reinstatement is part
  of the value: card, table, chart, meter, and copied report
  carry one subject under one declared reinstatement rule, and
  reinstatement never turns a reinstatement-unknown basis into a
  verdict or a pending confirmation into a declared basis.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published party seeking reinstatement, reinstating authority, subject,
  former status, basis, restoration rule, scope, and state; agent
  reinstatement names its party seeking reinstatement and prior loss,
  credential reinstatement its party seeking reinstatement and former scope apart,
  engine reinstatement its party seeking reinstatement and preservation,
  record reinstatement its entry seeking reinstatement and evidence loss, and a secret beside a
  reinstatement-bearing surface is never reinstatement text.
  Reinstatement is never auto-corrected by a decision; forcing a
  reinstatement, refusal, or closure is a
  separate, confirmed operator action on the exact subject
  and former status.
- **Type and colour come from tokens only.** Reinstatement text
  is set from the declared token at or above the 12px floor,
  selected geometry comes from spacing tokens, and literal
  sizes are closed. Party seeking reinstatement, reinstating authority, reinstated,
  reinstatement-unknown, warning, and critical states are never
  carried by accent colour, badge, dot, ring, glyph, or
  disabled styling alone; the state reads in words and in its
  pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical reinstatement values stay one
  token isolated in `<bdi>` under Q4, party seeking reinstatement and basis
  words stay with them, and no mirroring reverses party seeking reinstatement
  and reinstating authority, giver and receiver, before and after,
  numerator and denominator, Iran and foreign, inside and
  outside the tunnel, or download and upload. Fixed agent
  order under D4 is never re-sorted by a reinstatement state.
- **Reinstatement keeps its identity and actions.** Each
  reinstatement-bearing subject or verdict names its subject in
  words, its party seeking reinstatement, reinstating authority, former status, basis, and
  restoration rule are stated beside it and never by colour or glyph
  alone, and any action inside or beside a reinstatement-bearing
  surface is a real control keeping the 32px fine-pointer and
  44px touch floors. No reinstatement option, subject, former status,
  or rollback path is reachable only by hover or `title`.
- **Size and survival are declared.** A reinstatement-bearing
  subject wraps with its surface without clipping subject,
  party seeking reinstatement, reinstating authority, former status, basis, restoration rule, scope,
  notice, probation period, closure, consequence, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page into
  horizontal scroll, and a truncating reinstatement surface is a
  named variant with a keyboard-reachable path to the full
  declaration, never an omitted row alone. In forced-colors,
  reinstatement identity and state survive in system colours and
  words; under reduced-motion, a reinstatement-bearing word still
  updates in words without moving content or implying a basis
  that has not been accepted.

## 4. Proposal gate

Every reinstatement change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
capacity limit, an override label, a conflict toast, a busy
flag, or direct labelling cannot carry the meaning as well;
the reinstatement identity, party seeking reinstatement, reinstating authority, subject,
former status, basis, restoration rule, scope, notice, probation period, loss,
closure, and coverage semantics as published by Backend,
including what happens on failure, pending, partial
reinstatement, refusal, probation-period expiry,
rollback, and re-measurement and when the reinstatement takes
effect; the variant and its presentation pattern and
party-seeking-reinstatement/reinstating authority/reinstated/reinstatement-unknown rule; the
surfaces and sections affected; the reinstatement and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; reinstatement wording in FA and
EN; truncation, wrap, and scroll behaviour; direction
behaviour in FA/RTL and EN/LTR; the executing and accepting
owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A record
missing any field is returned, not accepted. Repurposing
reinstatement to fake a declared basis, hide a loss, overwrite a
basis silently, spend a probation period or confirmation window silently,
reinstate a value without its prior loss of status, or carry state is forbidden. No data, state,
rule, or effect is invented here; an unproven reinstatement stays
unbuilt. A proposal without a manager verdict changes nothing
and receives no credit; a pending pull request never moves a
tally.

## 5. Reinstatement proof, every change

Proof is per surface, never per reinstatement in isolation, in FA
and EN, light and dark.

- Every reinstatement actually takes effect with its declared
  variant and semantics: the declared party seeking reinstatement, reinstating authority,
  subject, former status, basis, and restoration rule are present at that
  call site, verified in the rendered layout, not assumed from
  the control name.
- The reinstatement is announced with its subject and scope;
  party seeking reinstatement, reinstating authority, reinstated, and reinstatement-unknown read
  in words, and empty, loading, and failed states are named,
  never an exact value, a bare dash, a bare question mark, a
  supplied zero, a hidden hint, or a silently swallowed read.
- Boundary cases are proven at the boundary: subjects at
  declaration, at refusal, at probation-period expiry, at reinstatement,
  and across reinstatement render the declared state, verdict,
  and label, a reinstated claim follows exactly the declared
  rule, a partial reinstatement names every subject's outcome,
  confirmation expiry rolls back in words, a failed read names
  which part of the basis still stands, and one subject keeps
  one reinstatement rule wherever it is compared.
- Visual, DOM, tab, and assistive order agree in both plans;
  the value and its words stay together, and no
  party seeking reinstatement/reinstating authority, giver/receiver, sent/received,
  numerator/denominator, or download/upload pair is silently
  reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, party seeking reinstatement,
  reinstating authority, former status, basis, restoration rule, scope, notice, probation period,
  closure, consequence, or action control is hidden, clipped,
  or pushed into page horizontal scroll, and actions keep the
  32/44 floors.
- Subject identity and state read from words beside the
  reinstatement; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; reinstatement controls are
  reachable by keyboard with effect announced, a destructive
  reinstatement or closure confirms with focus on Cancel, and a
  reinstatement change never strands focus or removes its result.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion,
  reinstatement-bearing updates still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never reinstatement acceptance, and code reading alone
never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, presentation pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared reinstatement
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
  of 62 keys are wired today. Reinstatement state and empty text
  follow the same rule; no reinstatement or scope word is baked
  into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. A reinstated subject
  inside that drawer follows this process, and closing the
  drawer returns focus to the invoking action. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:259`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No reinstatement change waives either gate; a
  destructive action beside a reinstatement-bearing surface still
  confirms with focus on Cancel, and a busy action still
  announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale-evidence threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no reinstatement
  labels a surface fresh, stale, online, or offline from an
  invented comparison, and no bulk-selection reinstatement pattern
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
one reinstatement score. A reinstatement change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
subject, party seeking reinstatement, reinstating authority, former status, basis, restoration rule,
scope, notice, probation period, closure, and identity in words, C4
reinstatement, loss, consequence, and named states stated, C5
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
the only pass; family and semantics, party seeking reinstatement and basis and
identity, reinstatement and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one
meaning carries agent-status, credential,
engine-purge, and restore-and-rollback dialects with no
declared party seeking reinstatement, reinstating authority, former status, prior
removal, basis, restoration rule, scope, notice, waiting
period, or closure, an unverified override with no
reinstating authority beside it, a kept previous
certificate with no restored-scope rule beside a narrowed
credential, a purge with no preserved or remaining-loss
statement beside a later reinstall, and unreported
counterparts rendered as the same absence as no seeking reinstatement
party, with unknown, loading, and failed collapsed into
dashes, absence, fallback parties, or swallowed reads
and no forced-colors layer, while both P0
gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance, compliance,
or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| REI1 | Manager verdict adopting this reinstatement process | Manager, UI/UX |
| REI2 | One reinstatement family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| REI3 | Subject, party seeking reinstatement, reinstating authority, former status, prior loss of status, basis, restoration rule, scope, notice, probation period, and closure declared for every variant, FA and EN | Frontend #1, Backend |
| REI4 | Subject identity, party seeking reinstatement, and basis in words beside the reinstatement-bearing form, never a bare number or toast | Frontend #1, QA |
| REI5 | Unknown, loading, and failed reinstatement states named | Frontend #2, Backend |
| REI6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| REI7 | One presentation pattern per variant, state, focus survival | Frontend #1, QA |
| REI8 | Reinstatement state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| REI9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| REI10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next agent-status, credential,
engine-purge, restore, or rollback change so
variant, subject, party seeking reinstatement, reinstating authority, former status, prior
removal, basis, restoration rule, scope, notice, and
probation period apply from the start. It takes
its exact former status after a fresh manager verdict; the
design-docs index update remains last, after a recount.
