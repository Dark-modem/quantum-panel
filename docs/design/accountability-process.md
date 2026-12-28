# Accountability process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (accountability
presentation, naming, variants, accountable party and
actor identity, answerability, and completeness,
keyboard and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`.
This document governs every accountability relied on
by an operator — who answers for a named act or
outcome over a named subject: the accountable party,
the actor who performed it, the source of the duty,
the scope and limits of what they answer for, the
evidence and record that bind them, the remedy or
escalation when the outcome fails, and until when:
desired-state and agent command accountability,
peer-panel accountability, signing and token
accountability, and operator, session, or endpoint
accountability.
It is distinct from delegation, authority, permission,
consent, agreement, attestation, certification,
qualification, eligibility, candidate, participation,
membership, enrolment, successor, and availability:
delegation governs the transfer of exercise, authority
the right itself, permission whether an act is
allowed, consent a grantor's agreement to a named
act, and audit the record of what happened, while
accountability governs who must answer — its exact
accountable party, actor, source of duty, subject,
act or outcome, scope and quantifier (this one, each,
both, all, or none), limits, conditions, evidence,
record, remedy, escalation, answerable time,
freshness, validity, transfer, discharge, and what it
does not cover. Accountability can be genuine yet
unassigned in words, current yet self-asserted, and
complete for one outcome while silent on another; the
actor is never automatically the accountable party,
delegating an act never silently moves who answers
for it, and absence of an accountability statement is
never proof that nobody answers unless the party
denominator is named. Two records derived from one
token, cache, or push are never independent
accountability. A private key, token, or secret
beside the accountability result is never
accountability text and is never re-shown. It changes
no surface, implements nothing, waives no gate, and
claims no sign-off. Open pull requests are pending
and receive no credit; only merged `dev` evidence
counts.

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
| Accountability presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared accountability treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Accountable party, actor, source of duty, subject, act or outcome, scope, limits, conditions, evidence, record, remedy, escalation, validity, verification, transfer, discharge, and consequence semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies
and does not own a fix. UI/UX does not implement panel
code unless a manager task explicitly expands scope.
Backend publishes the accountable party, actor, source
of duty, subject, act or outcome, scope, limits,
conditions, evidence, remedy, escalation, validity,
verification, transfer, and discharge; UI/UX states
how that answer is presented, named, and reached.
Neither may invent the other's half: the accountability
surface never states answerable, discharged,
undetermined, or selected Backend did not publish, and
no accountability is derived from a newer version
string, a recommended tag, a missing row, a primary
button, an enabled control, or a guess that available,
reachable, or relaying means someone answers.

## 2. Accountability on merged `dev` today

No accountability component ships, and who answers is
rebuilt per surface under competing words. Across the
twelve panel script, markup, and style files checked
on merged `dev`, `accountab` appears zero times and
`responsib` zero, `blame` zero, `traceab` zero,
`custody` zero, `answer for` once, `liab` 3, `owner`
28, `actor` 15, `operator` 26, `audit` 64,
`delegation` 3, `authority` 5, `consent` 6, and
`forced-colors` zero; whether the answerable party is
the panel pushing desired state, a relaying agent, a
peer panel, a signing key, a scoped token, a login
session, or an endpoint that consented is carried by
adjacency and local labels, and no surface names the
accountable party, the actor, the source of duty, the
subject, the act or outcome, the scope, the limits,
the evidence, the remedy, the escalation, the
answerable time, the validity, the transfer, the
discharge, and what the accountability does not cover
beside the control it stands over.

Desired-state and agent command accountability is the
fullest grammar and still local. Agent hints honestly
say online agents take Matrix desired state and relay
commands while a revoked agent can never connect
again (`app.js:642`), the mesh profile honestly arms
the agent's automatic 120 s rollback and asks for
confirmation in the banner (`mesh.js:104-107`), the
push toast honestly carries the revision when one
returns (`mesh.js:1554`), and turning a desired flag
off honestly makes the agent delete the engine, its
files, and its settings while the panel only asks
(`meshtabs.js:3197-3198`, `4055-4058`). Yet no
surface beside an agent names who answers when the
relayed command or the deletion goes wrong — this
panel, the agent, or the operator who asked — over
what acts and subjects, on what evidence, with what
remedy, or what revoking the agent leaves answerable
downstream, so answerable, merely enrolled,
self-asserted, and unreported share one card grammar
and relaying is read as answering.

Peer-panel accountability is a second grammar,
agreement named in a subtitle and measured by ping.
The benchmark link honestly names itself
Master/Worker dual-path synchronization with the
remote panel (`app.js:954`), and the dashboard
honestly refuses to call a peer connected while
`peer_sync_required` stands, rendering warn and
"mesh unverified" (`app.js:1501-1502`,
`3735-3736`). Yet no surface names which panel
answers for which acts or outcomes on the other,
what either must remedy when shared state diverges,
on what evidence, or what ending the link leaves
answerable on the foreign panel, so a pinging peer,
an answerable peer, and a merely reachable peer
share one warn badge and connection is read as
accountability.

Signing and token accountability is a third grammar,
answerability bound to a key and inferred for the
rest. The panel honestly says it creates its own
authority and signs a certificate for the IP for 825
days (`app.js:726`), a legacy release response
honestly never authorizes an explicit POST
(`app.js:4791`), the update review honestly states a
checksum manifest and signature are verified before
install and a failed check refuses the update
(`app.js:5297`), and the GitHub token field honestly
names its required permission in words, "Contents —
Read-only", isolated in `<bdi>` (`index.html:3215`),
while a 403, 404, or rate limit honestly reads
"Permission insufficient" (`app.js:4947`). Yet no
surface names who answers for what a signing key or
token holder did, over what acts and subjects, on
what record, when the duty expires, or how discharge
reaches copies already exercised, so answerable,
merely signed, exceeded, and never assigned share
one review row and a wider duty can silently be read
from a narrower one.

Operator, session, and endpoint accountability is a
fourth grammar, presence and consent read as
answering. Session and unauthorized failures honestly
return the operator to the login screen rather than
dressing a dead session as standing (`app.js:71`),
the benchmark wizard honestly requires consent from
both endpoints with cleanup acknowledged separately
by each (`index.html:3109`), names its consent,
measure, and cleanup-receipt phases in words
(`app.js:10195`), and honestly says both endpoints
confirmed cleanup only when that fact holds
(`app.js:10216`), while a missing counterpart
collapses to a bare dash (`app.js:10217`). Yet no
surface names which operator or endpoint answers for
whom, over what subjects, on what evidence, for how
long, or who remedies an outcome the actor produced,
so answerable, merely logged in, one-sided, and
never assigned share one topbar and one hint grammar.
`title=` appears 113 times across the checked files,
with no declared rule for which accountability
explanation a surface uses.

## 3. The accountability contract

- **Accountability must earn its place.** The
  accountability surface is presented only when it
  names a real, Backend-published accountable party,
  actor, source of duty, subject, act or outcome,
  scope, limits, evidence, record, remedy,
  escalation, verifier, validity, verification,
  transfer, discharge, and consequence, and a manager
  verdict records why that variant, rather than a
  state word, a version label, or direct labelling,
  carries the meaning. Accountability never creates
  an answerable, exceeded, undetermined, or admitted
  accountability Backend did not publish, never
  substitutes for a heading, caption, or empty state,
  and operational status is never carried by the
  accountability alone. Inventing the accountability
  dialect per section, and calling desired-state,
  peer, signing, token, operator, and endpoint
  accountability the same accountability without
  declared semantics, are forbidden.
- **One family, named variants, declared semantics.**
  Accountability is exactly one of: agent
  accountability (desired-state or command outcome,
  answerable party, remedy, revocation consequence);
  peer accountability (named panels, outcomes each
  answers for on the other, limits, ending
  consequence); signing or token accountability
  (named holder, included and excluded acts, expiry,
  discharge); operator or endpoint accountability
  (session or endpoint holder, acts, subjects, expiry,
  remedy); or internal handling declared as not
  accountability (an owner variable or layout owner
  with no operator duty). Each variant states its
  accountable party, actor, source of duty, subject,
  act or outcome, scope, limits, evidence, remedy,
  escalation, verifier, validity, verification,
  transfer, and discharge in the same declaration and
  is never a second badge, toast, or bare dash in
  accountability clothing.
- **Answerability never moves silently.** Delegating,
  relaying, signing, or consenting never by itself
  transfers who answers: every link names who kept
  the duty, who took it, and what remedy each owes,
  transfer is forbidden unless the published rule
  allows it with a named accepting party, and a
  downstream expiry never discharges an upstream duty
  early. A wider downstream duty, an unaccepted
  transfer, or an outcome outside the named scope is
  exceeded or unassigned, named in words, and never
  silently clamped to the covered part.
- **Answerable, discharged or expired, and never
  assigned are three facts.** Answerable names a party
  who must answer for a named act or outcome over a
  named subject inside its scope, limits, and validity
  window, discharged or expired names accountability
  that no longer stands, including every downstream
  link the discharge reaches, and never assigned names
  an outcome no accountability has established;
  expiring soon, unverified, mismatched, conditionally
  answerable, undetermined, unreported, and not
  applicable are further distinct facts. Each is named
  in words and never collapsed into one badge, toast,
  dash, disabled control, or success signal. An
  accountable party is never merely present, running,
  enrolled, relaying, enabled, or newer, an unassigned
  subject is never promised from absence alone, and a
  qualified or eligible subject is never answerable by
  adjacency.
- **Accountable party and actor are stated in words,
  never a silent accountability.** Every surface names
  its accountable party, the actor, the source of
  duty, the subject, the act or outcome, the scope
  and limits, the evidence and record, the remedy and
  escalation, the verifier, the answerable time, the
  validity window, the verification, the transfer
  owner, the discharge path, and who answers when the
  actor and the accountable party differ, in FA and EN
  where the surface does not already name them ("this
  panel answers for this subject until the named time;
  the agent only relays", "peer accountability for
  these outcomes; excluded outcomes and ending
  consequence named beside it"), and any badge or
  toast only reinforces the word. Accountable party,
  actor, source of duty, act, scope, limits, evidence,
  validity, verification, and transfer are Backend
  facts and are never decided by a browser timer, a
  version-string comparison, a cached fetch, or colour
  alone; `title` alone is never the criteria, and
  card, table, and inspector never disagree about the
  accountable party, actor, or result. Acting on
  behalf is disclosed beside the act, never dressed as
  the accountable party's own act, and the result
  outlives its toast beside the subject, without ever
  re-showing a secret.
- **Consequence is stated before commit.** Acting on
  the accountability where acting on the result
  disconnects, retires, excludes, or strands consumers
  — a revoked agent, a replaced artifact, a peer left
  holding answerable state — states that fate, what
  survives downstream, when the current thing stops,
  what remedy or restore exists, and what cannot be
  restored before the operator commits, confirms with
  focus on Cancel where the act is destructive, and
  never hides fate behind a generic confirm; a subject
  that merely remains answerable states its standing
  with the same prominence, and no surface lets the
  operator discover loss of accountability from a
  disconnection.
- **Unknown, loading, and failed are three states.**
  An unreported or unavailable accountable party,
  actor, evidence link, or accountability result is
  named in words and never a bare dash, a hidden hint,
  an empty status, or a silently swallowed fetch; a
  failed evaluation or act names the failure, whether
  the current thing and its downstream links still
  stand, and the retry, and never leaves a standing
  subject dressed as replaced, and a state shown before
  a fresh read is labelled with its read time. State
  text follows the single copy system in section 7.
- **One control pattern per variant.** Each variant
  declares one action pattern — review accountability,
  transfer or discharge, re-check accountability, or
  read-only declaration — with its keyboard model
  stated once; destructive and coexisting acts are
  never one unlabelled button, and the same fact is
  never a button in one surface and a silent switch in
  another without a verdict recording why. Acting on
  the accountability states whether it applies
  immediately or on restart, what it interrupts, what
  survives, and what the rollback is or that none
  exists, before the operator commits.
- **Defaults and absence keep their meaning.**
  Answerable, discharged, never assigned, conditionally
  answerable, undetermined, exceeded, expired,
  unreported, and not applicable are different facts,
  each named in words; none is encoded only as 0, an
  empty field, a missing row, a bare dash, a greyed
  card, a vanished toast, or a default the browser
  supplies. A changed accountable party, actor, scope,
  or verification is never changed silently: the
  current party and scope and the party and scope that
  will apply are both named before saving, and an empty
  or invalid field is rejected in words, never parsed
  into no subject, never-assigned, or a default
  lifetime.
- **Exactness end to end.** Display, copy, and
  submission carry exactly the published accountable
  party, actor, subject, act or outcome, scope,
  limits, evidence, and resulting state; remaining
  validity is named with its clock and never silently
  replaces the expiry moment, the accountability
  result is never shown without its accountable party,
  actor, subject, and act, and a secret beside the
  accountability result is never accountability text.
  Card, table, map, inspector, and event log carry the
  same accountable party, actor, subject, act, and
  result, or name why they differ.
- **Type and colour come from tokens only.**
  Accountability text is set from the declared token
  at or above the 12px floor, selected geometry comes
  from spacing tokens, and literal sizes are retired.
  Answerable, discharged, never assigned, undetermined,
  exceeded, and expired states are never carried by
  accent colour, badge, dot, ring, greyed row, or glyph
  alone; the state reads in words.
- **Direction and values stay honest.** Visual order,
  DOM order, tab order, and assistive-technology order
  agree in FA/RTL and EN/LTR; technical accountable
  party and actor names and values stay one token
  isolated in `<bdi>` under Q4, accountable party and
  actor words stay with them, duty order reads
  accountable party to actor in both directions, and no
  mirroring reverses answerable and discharged,
  accountable party and actor, upstream and downstream,
  Iran and foreign, or remaining and elapsed. Fixed
  agent order under D4 is never re-sorted by
  accountability.
- **Accountability keeps its identity and actions.**
  Each surface names its accountable party and actor in
  words; accountability, fate, and result are stated
  beside them and never by colour or glyph alone, and
  any action inside or beside the accountability result
  is a real control keeping the 32px fine-pointer and
  44px touch floors. No criteria, reason, or result is
  reachable only by hover, `title`, or a toast that has
  already vanished.
- **Size and survival are declared.** The
  accountability result wraps with its surface without
  clipping accountable party, actor, evidence, validity,
  consequence, or actions at 1440/1024/768/375 and 200%
  zoom, never pushes the page into horizontal scroll,
  and a truncating history is a named variant with a
  keyboard-reachable path to the full accountability
  list, never an omitted row alone. In forced-colors,
  accountable party and actor identity and state survive
  in system colours and words; under reduced-motion,
  state changes still without moving content or implying
  a pass that did not happen.

## 4. Proposal gate

Every accountability change is one record naming: the
change class (add, re-variant, re-word, restyle,
remove); why a state word, a version label, or direct
labelling cannot carry the meaning as well; the
accountable party and actor identity, source of duty,
subject, act or outcome, scope, limits, evidence,
record, remedy, escalation, validity, verification
anchor, transfer, discharge, and consequence semantics
as published by Backend, including what happens on
silence, refusal, failure, compromise, expiry, and
rollback and when the answer takes effect; the variant
and its control pattern and
answerable/expired-or-discharged/never-assigned
standard; the surfaces and sections affected; the
accountable party, actor, subject, act, and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; accountability wording
in FA and EN; truncation, wrap, and scroll behaviour;
direction behaviour in FA/RTL and EN/LTR; the executing
and accepting owners; the single denominator that will
move; and the rollback, which is the exact merge commit
to revert. A record missing any field is returned, not
accepted. Repurposing the accountability to fake a
pass, hide an unassigned subject, widen the duty
silently, transfer answerability silently, or carry
state is forbidden. No data, threshold, or effect is
invented here; an unassigned claim stays unbuilt. An
assessment without a manager verdict changes nothing
and receives no credit; a pending pull request never
moves a tally.

## 5. Accountability verification, every change

Accountability is per surface, never per subject in
isolation, in FA and EN, light and dark.

- Every accountability answer actually takes effect
  with its declared variant and semantics: the declared
  accountable party, actor, source of duty, subject,
  act or outcome, scope, limits, evidence, remedy,
  validity, and verification are present at that call
  site, verified in the rendered layout, not assumed
  from the control name.
- The result is announced with its accountable party,
  actor, subject, and validity; answerable, discharged
  or expired, and never assigned read in words, and
  empty, loading, and failed states are named, never a
  standing subject dressed as replaced, a bare dash, a
  hidden hint, or a silently swallowed read.
- A destructive act on the accountability is provably
  stated before commit with focus on Cancel, including
  the downstream discharge, and an answerable subject
  provably names its standing beside the control.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together,
  duty order stays accountable party to actor, and no
  answerable/discharged, accountable-party/actor, or
  remaining/elapsed pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no accountable
  party, actor, subject, act, evidence, validity,
  consequence, or action is hidden, clipped, or pushed
  into page horizontal scroll, and actions keep the
  32/44 floors.
- Accountable party, actor, subject, act, and validity
  read from words beside the accountability; removing
  colour and badge styling loses no information.
- Focus survives update and re-render; accountability
  controls are reachable by keyboard with effect
  announced, a destructive edit confirms with focus on
  Cancel, and the accountability change never strands
  focus or removes its value.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under
  reduced-motion, accountability transitions still
  without moving content.

A surface that cannot be verified is recorded as
unverified with its owner and next step, never rounded
up to a pass. Green CI alone is never accountability
acceptance, and code reading alone never passes an
effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals
   and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, control pattern, and state standard
   before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared
   accountability treatment and the pilot surface in one
   pull request per task branch, titled with name and
   role; Frontend #2 adopts in its own sections.
   Variant, semantics, effect, and parity change
   together, never the surface now and parity later.
4. **Verify** — QA re-checks every named surface by
   keyboard, in forced-colors, across collapse widths
   and both directions; the denominator never silently
   shrinks, and a removed dialect needs scripted proof
   of no consumption on the merged tree, including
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
  for state text. No parallel system, synonymous key, or
  new hardcoded text may be created. Implementation
  wires the same 62 keys, adds `tuNoVitals` with the
  approved #200 text, and removes the 29 dead keys only
  after proof of no consumption, with tests. Frontend #1
  and Frontend #2 execute in their own sections; UI/UX
  owns text and acceptance; QA verifies. Zero of 62 keys
  are wired today. Accountability state and empty text
  follow the same standard; no accountability word is
  baked into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end
  detail drawer; the separate detail page is removed;
  dialog is only for confirmation or a limited form.
  Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. The accountability
  surface inside that drawer follows this process, and
  closing the drawer returns focus to the invoking
  action. This is a decision, not an implementation
  claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy`
  block acceptance in every section until closed with
  merged evidence. No accountability change waives either
  gate; a destructive accountability action still
  confirms with focus on Cancel, and a busy action still
  announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no
  accountability surface labels a subject answerable or
  not answerable from an invented comparison, and no
  bulk-accountability pattern is introduced under D1.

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
into one accountability score. The accountability change
names the single denominator it moves; moving a tally
requires merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 accountable party, actor, and identity in
words, C4 scope, limits, evidence, remedy, validity,
trust, and named states stated, C5 direction and values
honest in FA/RTL and EN/LTR, C6 keyboard, touch, RTL,
and forced-colors, C7 P0 gate closed, C8 screenshot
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
accountable party and actor identity, scope, limits,
evidence and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because
desired-state relay, rollback arming, peer warn words,
signature verification, one token permission, session
return, and both-endpoint consent read in words while
accountable party, actor, source of duty, remedy,
escalation, transfer, and discharge never appear, with
unknown, loading, and failed collapsed into absences and
no forced-colors layer, while both P0 gates and
screenshot evidence fail in every section. Screenshots
are **0/108**; no section acceptance, compliance, or
sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| ACB1 | Manager verdict adopting this accountability process | Manager, UI/UX |
| ACB2 | One accountability family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| ACB3 | Accountable party, actor, source of duty, subject, act or outcome, scope, limits, evidence, record, remedy, escalation, verifier, validity, verification, transfer, discharge, and consequence declared for every variant, FA and EN | Frontend #1, Backend |
| ACB4 | Accountable party, actor, source of duty, subject, act, scope, limits, evidence, remedy, validity, and verification in words beside the subject, never a silent accountability or vanished toast | Frontend #1, QA |
| ACB5 | Unknown, loading, and failed accountability states named, subject and downstream standing or not | Frontend #2, Backend |
| ACB6 | Direction parity visual/DOM/tab/assistive, duty order both directions | Frontend #2, UI/UX |
| ACB7 | One control pattern per variant, consequence and discharge before commit, focus survival | Frontend #1, QA |
| ACB8 | Accountability state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| ACB9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| ACB10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next desired-state, peer,
signing, token, operator, or endpoint accountability
change so variant, accountable party, actor, source of
duty, subject, act or outcome, scope, limits, evidence,
remedy, validity, verification, transfer, and discharge
apply from the start. It takes its exact place after a
fresh manager verdict; the design-docs index update
remains last, after a recount.
