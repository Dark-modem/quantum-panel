# Readmission process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (readmission presentation,
naming, readmission variants, returning-party/admitter/subject/
place/prior-removal/basis/eligibility/waiting/refusal presentation,
keyboard and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`. This
document governs readmission itself: a connection,
session, agent, engine, service, cache entry, or record
that was removed, refused, expired, revoked, purged,
uninstalled, or cleared being allowed back into its place
— a connection returning when a pool drops below its
limit, a session signing in again beside a revoked agent
that can never connect again, an engine or service
reinstalled beside a desired-state push, and a record or
setting restored beside ordinary deletion. It is distinct
from eviction, which governs forced removal; from
preemption, which governs a challenger displacing an
incumbent; from reservation, which governs holding aside
before use; from expiry, which governs a natural end at a
published time; from revocation, which governs authority
withdrawn; from deletion, which governs a record
destroyed; from rollback, which governs returning to a
prior version or profile; from restore, which governs
bringing back settings or data; and from reconnect, a
capacity limit, a purge label, or a session-expired toast,
none of which by itself states a readmission.
Readmission governs the return itself: the returning
party, the admitter, the subject and place regained, the
prior removal, the basis and eligibility rule, scope and
limits, notice, waiting period, evidence, what remains
lost, preservation or requeue, refusal, and closure. A
reconnect was not necessarily a readmission, a restored
setting was not necessarily a readmitted party, a revoked
agent is not readmitted by silence, and delay or repeated
attempts never authorise return by themselves; that
judgement is published, never assumed. It changes no
surface, implements nothing, readmits nothing, and claims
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
| Readmission presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared readmission treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Readmission identity, returning party, admitter, subject, place, prior removal, basis, eligibility rule, scope, notice, waiting period, remaining loss, preservation, requeue, refusal, closure, retention, and eligibility semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner readmits a returning party on its own say-so, and no
owner treats another owner's silence as consent to
readmit. QA only verifies and does not own a fix. UI/UX
does not implement panel code unless a manager task
explicitly expands scope. Backend publishes the returning party,
the admitter, the subject and place, and the basis,
eligibility rule, scope, notice, waiting period, loss, and closure rules;
UI/UX states how returning party, admitter, readmitted,
refused and readmission-unknown are presented,
named, and reached. Neither may invent the other's half:
readmission never states an eligibility rule, a waiting period, a
preservation, or a readmission Backend did not publish,
and no surface presents a reconnect, a restore, a rollback,
an expiry, or a capacity limit as a declared readmission in a
way another surface contradicts. A secret beside a
readmission-bearing surface is never readmission text, and
no credential, token, or private key is ever rendered to
prove who readmitted whom.

## 2. Readmission on merged `dev` today

No readmission component ships, and return after removal
is rebuilt surface by surface from competing dialects.
Across the twenty-one panel script, markup, and style
files checked on merged `dev`, `readmission`, `readmit`,
`readmitted`, and `rejoin` appear zero times, while
`reconnect` appears 7, `restore` 107, `revoked` 25,
`expired` 18, `purge` 7, `uninstall` 12, and
`forced-colors` zero. Whether a word means a declared
readmission, a mere reconnect, a restored setting, a
rolled-back version, a fresh sign-in, or a permanent
refusal is carried by adjacency and a local label, and no
surface names returning party, admitter, subject, place,
prior removal, basis, eligibility rule, scope, notice,
waiting period, evidence, remaining loss, preservation,
refusal, and closure together beside the subject.

Pool capacity is the first dialect, the limit named and
the returning connection left unstated. The pool surface
honestly says a server at its connection limit takes no
new connections until it drops below 90% of it
(`index.html:3995`), the performance surface honestly
sizes pool counts from pool-full errors, active
connections, CPU, and free RAM (`app.js:906`,
`index.html:2680`, `2702`), and applying capacity honestly
says pool sizes were saved and the tunnel restarted with
them (`app.js:6056`). Yet no surface names which refused
or removed connection, if any, is readmitted first when
room returns, which eligibility rule chooses it, what
notice or waiting period applies, or what it lost while
out, so refused, queued, readmitted, reconnected, and
readmission-unknown are one limit or toast apart and a
capacity limit reads as a declared readmission.

Session and agent return is the second dialect, expiry
and permanent refusal named and readmission left
unstated. The agents surface honestly says revoked agents
can never connect again (`app.js:642`), logout is
honestly best-effort and always falls through to the login
screen (`app.js:550`, `4637`), and an expired session is
named in words (`app.js:224`, `8172`; `meshtabs.js:334`).
Yet no surface names whether an expired session may sign
in again as the same party, who the admitter is, what
waiting period or evidence applies, or how that differs
from a revoked agent's permanent refusal, so expired,
revoked, logged out, readmitted, and
readmission-unknown are one login screen apart.

Engine and service return is the third dialect, removal
named in full and its readmission basis left local. The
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
surface names what a later reinstall readmits, what was
preserved beyond the named keypair, what remains lost, or
who admits the engine back, so purged, uninstalled,
desired-off, reinstalled, readmitted, and
readmission-unknown are one confirm apart and a purge
label reads as a declared readmission.

Restore and rollback are the fourth dialect, settings and
versions returned and the returning party left unstated.
The update surface honestly says the previous binary is
kept for rollback and restored if the new panel does not
start (`app.js:5298-5299`), the mesh surface honestly
arms a 120-second rollback with Confirm keep and Rollback
now (`mesh.js:104-107`), and network settings honestly
offer Restore Previous Settings (`index.html:1936`,
`1940`). Yet no surface names which party, if any, is
readmitted by that return, what eligibility or evidence
governs it, or what loss remains after the old settings
or binary come back, so restored, rolled back,
reconnected, readmitted, and readmission-unknown are one
absence apart and a restore label reads as a readmission
rule. `title=` appears 117 times across the checked files.

## 3. The readmission contract

- **Readmission must earn its authority.** A subject is
  presented as readmitted only at a strength that names a
  real, Backend-published returning party, admitter, subject,
  place, prior removal, basis, and eligibility rule,
  scope, notice, waiting period, remaining loss, and
  closure rules, and a manager verdict records
  why that variant, rather than a reconnect, a restore
  label, a rollback label, a capacity limit, or direct
  labelling, carries the meaning. Readmission never creates
  an eligibility rule, a waiting period, a preservation, or an
  eligibility Backend did not publish, never readmits by
  silence, delay, or repeated attempts, and never extends
  one readmission to a neighbouring connection, session, cache entry,
  engine, or record, never substitutes for a heading, caption,
  or empty state, and operational status is never carried
  by a silent push or refresh alone. Presenting a reconnect
  as a readmission, a restore as a readmission, a queued
  returning party as already readmitted, and an unknown
  returning party as nobody are forbidden.
- **One family, named variants, declared semantics.**
  Readmission is exactly one of: capacity readmission (a named
  returning connection or run allowed back into a named
  place when room returns, against its prior refusal or
  removal, eligibility rule, notice, waiting period,
  remaining loss, and refusal consequences); session
  readmission (a named returning session or agent allowed back after expiry,
  logout, or removal, against its admitter, notice,
  remaining loss, and refusal consequences, with revoked
  permanent refusal declared apart); engine readmission (a named
  returning engine or service reinstalled or restarted
  after purge or uninstall, against its basis,
  preservation, remaining loss, and refusal consequences);
  record readmission (a named returning cache entry or record restored after clearing
  or deletion, against its eligibility rule, evidence
  loss, preservation, and refusal consequences); or no readmission,
  declared as such (returning party unknown, in words). Each
  variant states its returning party, admitter, subject, place,
  basis, eligibility rule, scope, notice, waiting period, and closure
  in the same declaration and is never a second toast,
  badge, or refresh button in readmission clothing.
- **Returning party, admitter, readmitted, and
  readmission-unknown are four facts.** A party still out,
  an admitter yet to decide, a party actually readmitted
  back into its place, and a party whose readmission was
  never published are each named in words
  and never collapsed into one dash, zero, pill, dot,
  toast, or absence. Refused, queued, waiting,
  preserved, requeued, readmitted, superseded, expired,
  closed, shared, and unreported are distinct further
  facts, readmission is never dressed as safe or as failed
  without the published rule, and readmission never masks
  down, cut, expired, revoked, or not-serving — those facts
  are named beside it.
- **One subject, one readmission rule.** The same subject
  keeps one declared returning party, admitter, place,
  basis, eligibility rule, and scope rule on card, table, chart,
  meter, tooltip, and copied report, or the difference is a
  declared variant with its rule named in words where the
  values are compared. A capacity limit beside a refused entry
  judged as a readmission, a purge beside the returning
  party it later readmits never named, an expiry beside
  its returning party,
  and a returning party named on one surface and reversed on
  another are forbidden without that declaration; `title`
  alone is never the readmission.
- **Readmission is a Backend fact, and says so.** A
  returning party, admitter, place, basis, eligibility rule, scope,
  notice, waiting period, loss, and closure outcome run on the exact
  Backend-published basis, never on a browser timer, a
  string comparison of loaded reports, a source enum the
  browser maps to a friendlier word, or a fallback
  returning party, and the surface names that basis — and what
  filling, expiring, revoking, purging, clearing,
  confirming, rolling back, restoring, reconnecting,
  starting, cancelling, or deleting the subject does to the
  readmission — in words where a readmitted label could
  appear to contradict the evidence. Returning parties, admitters,
  places, bases, priorities, scopes, notices, and waiting periods
  are Backend facts and are never decided by a browser
  percent, a meter width, or a refresh habit.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable returning party, admitter, place,
  basis, eligibility rule, scope, notice, waiting period, or readmission
  outcome is named in words and never a bare dash, a hidden
  hint, an empty plan, a returning party the browser supplies, or
  a silently swallowed fetch; a failed readmission read names
  the failure, which part of the basis still stands, and the
  retry, and never leaves a stale verdict dressed as
  current. State text follows the single copy system in
  section 7.
- **One presentation pattern per variant.** Each variant
  declares one pattern — capacity surface with returning party,
  limit, prior refusal, and refusal consequences reachable,
  session surface with returning party and expiry or
  revocation declared apart, engine surface with returning
  party, preservation, and remaining loss declared, or
  record surface with returning entry, evidence loss, and
  refusal reachable — with its
  keyboard model stated once; the same subject is never
  readmitted on one surface, merely expired on another, and
  absent on a third without a verdict recording why.
  Acting on a readmission states whether it readmits, refuses,
  queues, preserves, requeues, closes, or deletes, what evidence it re-reads, and what stop and
  rollback do to the basis, before the operator commits; a
  destructive refusal or closure confirms with focus on
  Cancel and names the returning party it keeps out.
- **Readmission is a promise kept in words.** A returning party,
  admitter, place, basis, eligibility rule, or scope is never
  changed without the old and new rules both named in words
  before the change; a partial readmission names which
  subjects were readmitted and which were not, an empty or
  invalid readmission field is refused in words, never parsed
  as no returning party, unlimited eligibility rule, off, or a default,
  and a refused, readmitted, or closed readmission is a named
  state, never a silent absence. Declared readmission is part
  of the value: card, table, chart, meter, and copied report
  carry one subject under one declared readmission rule, and
  readmission never turns a readmission-unknown basis into a
  verdict or a pending confirmation into a declared basis.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published returning party, admitter, subject,
  place, basis, eligibility rule, scope, and state; capacity
  readmission names its returning party and prior refusal,
  session readmission its returning party and expiry apart,
  engine readmission its returning party and preservation,
  record readmission its returning entry and evidence loss, and a secret beside a
  readmission-bearing surface is never readmission text.
  Readmission is never auto-corrected by a decision; forcing a
  readmission, refusal, or closure is a
  separate, confirmed operator action on the exact subject
  and place.
- **Type and colour come from tokens only.** Readmission text
  is set from the declared token at or above the 12px floor,
  selected geometry comes from spacing tokens, and literal
  sizes are closed. Returning party, admitter, readmitted,
  readmission-unknown, warning, and critical states are never
  carried by accent colour, badge, dot, ring, glyph, or
  disabled styling alone; the state reads in words and in its
  pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical readmission values stay one
  token isolated in `<bdi>` under Q4, returning party and basis
  words stay with them, and no mirroring reverses returning party
  and admitter, giver and receiver, before and after,
  numerator and denominator, Iran and foreign, inside and
  outside the tunnel, or download and upload. Fixed agent
  order under D4 is never re-sorted by a readmission state.
- **Readmission keeps its identity and actions.** Each
  readmission-bearing subject or verdict names its subject in
  words, its returning party, admitter, place, basis, and
  eligibility rule are stated beside it and never by colour or glyph
  alone, and any action inside or beside a readmission-bearing
  surface is a real control keeping the 32px fine-pointer and
  44px touch floors. No readmission option, subject, place,
  or rollback path is reachable only by hover or `title`.
- **Size and survival are declared.** A readmission-bearing
  subject wraps with its surface without clipping subject,
  returning party, admitter, place, basis, eligibility rule, scope,
  notice, waiting period, closure, consequence, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page into
  horizontal scroll, and a truncating readmission surface is a
  named variant with a keyboard-reachable path to the full
  declaration, never an omitted row alone. In forced-colors,
  readmission identity and state survive in system colours and
  words; under reduced-motion, a readmission-bearing word still
  updates in words without moving content or implying a basis
  that has not been accepted.

## 4. Proposal gate

Every readmission change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
capacity limit, an override label, a conflict toast, a busy
flag, or direct labelling cannot carry the meaning as well;
the readmission identity, returning party, admitter, subject,
place, basis, eligibility rule, scope, notice, waiting period, loss,
closure, and coverage semantics as published by Backend,
including what happens on failure, pending, partial
readmission, refusal, waiting-period expiry,
rollback, and re-measurement and when the readmission takes
effect; the variant and its presentation pattern and
returning-party/admitter/readmitted/readmission-unknown rule; the
surfaces and sections affected; the readmission and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; readmission wording in FA and
EN; truncation, wrap, and scroll behaviour; direction
behaviour in FA/RTL and EN/LTR; the executing and accepting
owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A record
missing any field is returned, not accepted. Repurposing
readmission to fake a declared basis, hide a loss, overwrite a
basis silently, spend a waiting period or confirmation window silently,
readmit a value without its prior removal, or carry state is forbidden. No data, state,
rule, or effect is invented here; an unproven readmission stays
unbuilt. A proposal without a manager verdict changes nothing
and receives no credit; a pending pull request never moves a
tally.

## 5. Readmission proof, every change

Proof is per surface, never per readmission in isolation, in FA
and EN, light and dark.

- Every readmission actually takes effect with its declared
  variant and semantics: the declared returning party, admitter,
  subject, place, basis, and eligibility rule are present at that
  call site, verified in the rendered layout, not assumed from
  the control name.
- The readmission is announced with its subject and scope;
  returning party, admitter, readmitted, and readmission-unknown read
  in words, and empty, loading, and failed states are named,
  never an exact value, a bare dash, a bare question mark, a
  supplied zero, a hidden hint, or a silently swallowed read.
- Boundary cases are proven at the boundary: subjects at
  declaration, at refusal, at waiting-period expiry, at readmission,
  and across readmission render the declared state, verdict,
  and label, a readmitted claim follows exactly the declared
  rule, a partial readmission names every subject's outcome,
  confirmation expiry rolls back in words, a failed read names
  which part of the basis still stands, and one subject keeps
  one readmission rule wherever it is compared.
- Visual, DOM, tab, and assistive order agree in both plans;
  the value and its words stay together, and no
  returning party/admitter, giver/receiver, sent/received,
  numerator/denominator, or download/upload pair is silently
  reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, returning party,
  admitter, place, basis, eligibility rule, scope, notice, waiting period,
  closure, consequence, or action control is hidden, clipped,
  or pushed into page horizontal scroll, and actions keep the
  32/44 floors.
- Subject identity and state read from words beside the
  readmission; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; readmission controls are
  reachable by keyboard with effect announced, a destructive
  readmission or closure confirms with focus on Cancel, and a
  readmission change never strands focus or removes its result.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion,
  readmission-bearing updates still without moving content.

A surface that cannot be proven is recorded as unproven with
its owner and next step, never rounded up to a pass. Green CI
alone is never readmission acceptance, and code reading alone
never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the
   variant, presentation pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared readmission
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
  of 62 keys are wired today. Readmission state and empty text
  follow the same rule; no readmission or scope word is baked
  into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. A readmitted subject
  inside that drawer follows this process, and closing the
  drawer returns focus to the invoking action. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:259`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No readmission change waives either gate; a
  destructive action beside a readmission-bearing surface still
  confirms with focus on Cancel, and a busy action still
  announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale-evidence threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no readmission
  labels a surface fresh, stale, online, or offline from an
  invented comparison, and no bulk-selection readmission pattern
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
one readmission score. A readmission change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
subject, returning party, admitter, place, basis, eligibility rule,
scope, notice, waiting period, closure, and identity in words, C4
readmission, loss, consequence, and named states stated, C5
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
the only pass; family and semantics, returning party and basis and
identity, readmission and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because one
meaning carries pool-capacity, session-and-agent,
engine-purge, and restore-and-rollback dialects with no
declared returning party, admitter, place, prior
removal, basis, eligibility rule, scope, notice, waiting
period, or closure, a connection limit with no returning
connection beside it, an expired session with no
readmission rule beside a revoked agent's permanent
refusal, a purge with no preserved or remaining-loss
statement beside a later reinstall, and unreported
counterparts rendered as the same absence as no returning
party, with unknown, loading, and failed collapsed into
dashes, absence, fallback parties, or swallowed reads
and no forced-colors layer, while both P0
gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance, compliance,
or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| RDM1 | Manager verdict adopting this readmission process | Manager, UI/UX |
| RDM2 | One readmission family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| RDM3 | Subject, returning party, admitter, place, prior removal, basis, eligibility rule, scope, notice, waiting period, and closure declared for every variant, FA and EN | Frontend #1, Backend |
| RDM4 | Subject identity, returning party, and basis in words beside the readmission-bearing form, never a bare number or toast | Frontend #1, QA |
| RDM5 | Unknown, loading, and failed readmission states named | Frontend #2, Backend |
| RDM6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| RDM7 | One presentation pattern per variant, state, focus survival | Frontend #1, QA |
| RDM8 | Readmission state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| RDM9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| RDM10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next pool-capacity, session,
agent, engine-purge, restore, or rollback change so
variant, subject, returning party, admitter, place, prior
removal, basis, eligibility rule, scope, notice, and
waiting period apply from the start. It takes
its exact place after a fresh manager verdict; the
design-docs index update remains last, after a recount.
