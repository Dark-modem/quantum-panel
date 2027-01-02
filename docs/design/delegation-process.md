# Delegation process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (delegation
presentation, naming, variants, delegator and delegate
identity, chain, scope narrowing, and completeness,
keyboard and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`.
This document governs every delegation relied on by an
operator — one party exercising a named act over a
named subject on behalf of another: who delegated to
whom, from what source of right, through what chain
and depth, inside what narrowed scope and limits,
whether sub-delegation is allowed, who stays
accountable, and until when: desired-state and agent
command delegation, peer-panel delegation, signing and
token delegation, and operator, session, or endpoint
delegation.
It is distinct from authority, permission, consent,
agreement, attestation, certification, qualification,
eligibility, candidate, participation, membership,
enrolment, successor, and availability: authority
governs the right itself, permission whether an act
is allowed, consent a grantor's agreement to a named
act, and certification an identity or key binding,
while delegation governs the transfer of exercise —
its exact delegator, delegate, source, chain and
depth, subject, act, scope and quantifier (this one,
each, both, all, or none), limits, conditions,
delegated time, freshness, validity, sub-delegation,
revocation cascade, accountability, and what it does
not cover. A delegation can be genuine yet exceeded,
current yet self-asserted, and complete for one scope
while silent on another; a delegate never holds more
than the delegator held, scope only narrows down the
chain, and absence of a delegation statement is never
proof of no delegation unless the delegator
denominator is named. Two delegations derived from
one token, cache, or push are never independent
delegation. A private key, token, or secret beside
the delegation result is never delegation text and is
never re-shown. It changes no surface, implements
nothing, waives no gate, and claims no sign-off.
Open pull requests are pending and receive no credit;
only merged `dev` evidence counts.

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
| Delegation presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared delegation treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Delegator, delegate, source of right, chain and depth, subject, act, scope, limits, conditions, validity, sub-delegation, verification, renewal, revocation cascade, accountability, and consequence semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies
and does not own a fix. UI/UX does not implement panel
code unless a manager task explicitly expands scope.
Backend publishes the delegator, delegate, source of
right, chain, subject, act, scope, limits, conditions,
validity, sub-delegation, verification, renewal, and
revocation; UI/UX states how that answer is presented,
named, and reached. Neither may invent the other's
half: the delegation surface never states delegated,
revoked, undetermined, or selected Backend did not
publish, and no delegation is derived from a newer
version string, a recommended tag, a missing row, a
primary button, an enabled control, or a guess that
available, reachable, or relaying means delegated.

## 2. Delegation on merged `dev` today

No delegation component ships, and acting on behalf
of another is rebuilt per surface under competing
words. Across the fifteen panel script, markup, and
style files checked on merged `dev`, `delegate`
appears 3 times and `delegation` 3, only in
event-handler comments (`index.html:4041`,
`meshtabs.js:13`, `meshtabs.js:16`,
`topology.js:504`), `delegated` 2, `behalf` and
`on behalf` zero, `sub-deleg` and `redeleg` zero,
`authority` 5, `authorize` 12, `permission` 5,
`consent` 6, `grant` and `mandate` zero, `relay` 30,
`desired` 9, `peer` 733, `token` 478, `session` 98,
`revoke` 38, `revoked` 25, `issuer` once, `signed`
49, and `forced-colors` zero; whether the exercise
is a desired-state push, a relayed command, a peer
panel, a scoped token, a signing key, a login
session, or an endpoint acting for the operator is
carried by adjacency and local labels, and no surface
names delegator, delegate, source of right, chain
and depth, subject, act, scope, limits, delegated
time, validity, sub-delegation, revocation cascade,
accountability, and what the delegation does not
cover beside the control it stands over.

Desired-state and agent command delegation is the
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
surface beside an agent names who delegated command
exercise to it, over what acts and subjects, through
what chain, whether it may sub-delegate to another
agent or core, inside what limits, or what revoking
the delegator leaves standing downstream, so
delegated, merely enrolled, self-asserted, and
unreported share one card grammar and relaying is
read as delegated.

Peer-panel delegation is a second grammar, agreement
named in a subtitle and measured by ping. The
benchmark link honestly names itself Master/Worker
dual-path synchronization with the remote panel
(`app.js:954`), and the dashboard honestly refuses
to call a peer connected while `peer_sync_required`
stands, rendering warn and "mesh unverified"
(`app.js:1501-1502`, `3735-3736`). Yet no surface
names which panel delegates which acts to which,
what either may do on the other's behalf, through
what chain, inside what limits, or what ending the
delegation leaves running on the foreign panel, so a
pinging peer, a delegated peer, and a merely
reachable peer share one warn badge and connection
is read as delegation.

Signing and token delegation is a third grammar,
exercise bound to a key and inferred for the rest.
The panel honestly says it creates its own authority
and signs a certificate for the IP for 825 days
(`app.js:726`), a legacy release response honestly
never authorizes an explicit POST (`app.js:4791`),
the update review honestly states a checksum
manifest and signature are verified before install
and a failed check refuses the update
(`app.js:5297`), and the GitHub token field honestly
names its required permission in words, "Contents —
Read-only", isolated in `<bdi>` (`index.html:3215`),
while a 403, 404, or rate limit honestly reads
"Permission insufficient" (`app.js:4947`). Yet no
surface names who delegated signing or token
exercise, to what holder, over what acts and
subjects, whether the holder may pass it on, when
it expires, or how revocation cascades to copies
already exercised, so delegated, merely signed,
exceeded, and never delegated share one review row
and a wider scope can silently be read from a
narrower one.

Operator, session, and endpoint delegation is a
fourth grammar, presence and consent read as
exercise. Session and unauthorized failures honestly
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
surface names which operator or endpoint acts for
whom, over what subjects, through what chain, for
how long, or who answers for an act the delegate
performed, so delegated, merely logged in,
one-sided, and never delegated share one topbar and
one hint grammar. `title=` appears 115 times across
the checked files, with no declared rule for which
delegation explanation a surface uses.

## 3. The delegation contract

- **Delegation must earn its place.** The delegation
  surface is presented only when it names a real,
  Backend-published delegator, delegate, source,
  subject, act, scope, limits, chain and depth,
  sub-delegation rule, verifier, validity,
  verification, renewal, revocation cascade,
  accountability, and consequence, and a manager
  verdict records why that variant, rather than a
  state word, a version label, or direct labelling,
  carries the meaning. Delegation never creates a
  delegated, exceeded, undetermined, or admitted
  delegation Backend did not publish, never
  substitutes for a heading, caption, or empty state,
  and operational status is never carried by the
  delegation alone. Inventing the delegation dialect
  per section, and calling desired-state, peer,
  signing, token, operator, and endpoint delegation
  the same delegation without declared semantics, are
  forbidden.
- **One family, named variants, declared semantics.**
  Delegation is exactly one of: agent delegation
  (desired-state or command exercise, chain, limits,
  revocation consequence); peer delegation (named
  panels, acts each may perform for the other,
  limits, ending consequence); signing or token
  delegation (named holder, included and excluded
  acts, expiry, revocation cascade); operator or
  endpoint delegation (session or endpoint holder,
  acts, subjects, expiry, accountability); or
  internal handling declared as not delegation (an
  event-handler delegation or layout variable with
  no operator right). Each variant states its
  delegator, delegate, source, subject, act, scope,
  limits, chain, sub-delegation rule, verifier,
  validity, verification, renewal, and revocation in
  the same declaration and is never a second badge,
  toast, or bare dash in delegation clothing.
- **Scope only narrows down the chain.** A delegate
  never exercises more than the delegator held: every
  link names what it kept, what it dropped, and what
  it may pass on, sub-delegation is forbidden unless
  the published rule allows it with a named maximum
  depth, and a downstream expiry never outlives its
  upstream delegation. A wider downstream scope, a
  deeper chain than declared, or an act outside the
  narrowed scope is exceeded, named in words, and
  never silently clamped to the allowed part.
- **Delegated, revoked or expired, and never
  delegated are three facts.** Delegated names an act
  a named delegate may perform for a named delegator
  over a named subject inside its narrowed scope,
  limits, and validity window, revoked or expired
  names delegation that no longer stands, including
  every downstream link the cascade reaches, and
  never delegated names an act no delegation has
  established; expiring soon, unverified, mismatched,
  conditionally delegated, undetermined, unreported,
  and not applicable are further distinct facts. Each
  is named in words and never collapsed into one
  badge, toast, dash, disabled control, or success
  signal. A delegate is never merely present,
  running, enrolled, relaying, enabled, or newer, an
  undelegated subject is never promised from absence
  alone, and a qualified or eligible subject is never
  delegated by adjacency.
- **Delegator and delegate are stated in words, never
  a silent delegation.** Every surface names its
  delegator, the delegate, the source, the subject,
  the act, the scope and limits, the chain and depth,
  the sub-delegation rule, the verifier, the
  delegated time, the validity window, the
  verification, the renewal owner, the revocation
  path and cascade, and who stays accountable, in FA
  and EN where the surface does not already name them
  ("agent delegated by this panel for this subject
  until the named time; sub-delegation not allowed",
  "peer delegation for these acts; excluded acts and
  ending consequence named beside it"), and any badge
  or toast only reinforces the word. Delegator,
  delegate, source, act, scope, limits, chain,
  validity, verification, and renewal are Backend
  facts and are never decided by a browser timer, a
  version-string comparison, a cached fetch, or colour
  alone; `title` alone is never the criteria, and
  card, table, and inspector never disagree about the
  delegator, delegate, or result. Acting on behalf is
  disclosed beside the act, never dressed as the
  delegator's own act, and the result outlives its
  toast beside the subject, without ever re-showing
  a secret.
- **Consequence is stated before commit.** Acting on
  the delegation where acting on the result
  disconnects, retires, excludes, or strands
  consumers — a revoked agent, a replaced artifact,
  a peer left running delegated state — states that
  fate, what survives downstream, when the current
  thing stops, what renewal or restore exists, and
  what cannot be restored before the operator
  commits, confirms with focus on Cancel where the
  act is destructive, and never hides fate behind a
  generic confirm; a subject that merely remains
  delegated states its standing with the same
  prominence, and no surface lets the operator
  discover loss of the delegation from a
  disconnection.
- **Unknown, loading, and failed are three states.**
  An unreported or unavailable delegator, delegate,
  chain link, or delegation result is named in words
  and never a bare dash, a hidden hint, an empty
  status, or a silently swallowed fetch; a failed
  evaluation or act names the failure, whether the
  current thing and its downstream links still stand,
  and the retry, and never leaves a standing subject
  dressed as replaced, and a state shown before a
  fresh read is labelled with its read time. State
  text follows the single copy system in section 7.
- **One control pattern per variant.** Each variant
  declares one action pattern — review delegation,
  renew or replace, re-check delegation, or read-only
  declaration — with its keyboard model stated once;
  destructive and coexisting acts are never one
  unlabelled button, and the same fact is never a
  button in one surface and a silent switch in
  another without a verdict recording why. Acting on
  the delegation states whether it applies
  immediately or on restart, what it interrupts, what
  survives, and what the rollback is or that none
  exists, before the operator commits.
- **Defaults and absence keep their meaning.**
  Delegated, revoked, never delegated, conditionally
  delegated, undetermined, exceeded, expired,
  unreported, and not applicable are different facts,
  each named in words; none is encoded only as 0, an
  empty field, a missing row, a bare dash, a greyed
  card, a vanished toast, or a default the browser
  supplies. A changed delegator, delegate, scope, or
  verification is never changed silently: the current
  delegate and scope and the delegate and scope that
  will apply are both named before saving, and an
  empty or invalid field is rejected in words, never
  parsed into no subject, never-delegated, or a
  default lifetime.
- **Exactness end to end.** Display, copy, and
  submission carry exactly the published delegator,
  delegate, subject, act, scope, limits, chain, and
  resulting state; remaining validity is named with
  its clock and never silently replaces the expiry
  moment, the delegation result is never shown
  without its delegator, delegate, subject, and act,
  and a secret beside the delegation result is never
  delegation text. Card, table, map, inspector, and
  event log carry the same delegator, delegate,
  subject, act, and result, or name why they differ.
- **Type and colour come from tokens only.**
  Delegation text is set from the declared token at
  or above the 12px floor, selected geometry comes
  from spacing tokens, and literal sizes are retired.
  Delegated, revoked, never delegated, undetermined,
  exceeded, and expired states are never carried by
  accent colour, badge, dot, ring, greyed row, or
  glyph alone; the state reads in words.
- **Direction and values stay honest.** Visual order,
  DOM order, tab order, and assistive-technology
  order agree in FA/RTL and EN/LTR; technical
  delegator and delegate names and values stay one
  token isolated in `<bdi>` under Q4, delegator and
  delegate words stay with them, chain order reads
  delegator to delegate in both directions, and no
  mirroring reverses delegated and revoked, delegator
  and delegate, upstream and downstream, Iran and
  foreign, or remaining and elapsed. Fixed agent
  order under D4 is never re-sorted by delegation.
- **Delegation keeps its identity and actions.** Each
  surface names its delegator and delegate in words;
  delegation, fate, and result are stated beside them
  and never by colour or glyph alone, and any action
  inside or beside the delegation result is a real
  control keeping the 32px fine-pointer and 44px
  touch floors. No criteria, reason, or result is
  reachable only by hover, `title`, or a toast that
  has already vanished.
- **Size and survival are declared.** The delegation
  result wraps with its surface without clipping
  delegator, delegate, chain, validity, consequence,
  or actions at 1440/1024/768/375 and 200% zoom,
  never pushes the page into horizontal scroll, and a
  truncating history is a named variant with a
  keyboard-reachable path to the full delegation
  list, never an omitted row alone. In forced-colors,
  delegator and delegate identity and state survive
  in system colours and words; under reduced-motion,
  state changes still without moving content or
  implying a pass that did not happen.

## 4. Proposal gate

Every delegation change is one record naming: the
change class (add, re-variant, re-word, restyle,
remove); why a state word, a version label, or direct
labelling cannot carry the meaning as well; the
delegator and delegate identity, source, subject,
act, scope, limits, chain and depth, sub-delegation
rule, validity, verification anchor, renewal,
revocation cascade, accountability, and consequence
semantics as published by Backend, including what
happens on silence, refusal, failure, compromise,
expiry, and rollback and when the answer takes
effect; the variant and its control pattern and
delegated/expired-or-revoked/never-delegated
standard; the surfaces and sections affected; the
delegator, delegate, subject, act, and call-site
denominator counted on merged `dev` before the
change, script-injected markup included; delegation
wording in FA and EN; truncation, wrap, and scroll
behaviour; direction behaviour in FA/RTL and EN/LTR;
the executing and accepting owners; the single
denominator that will move; and the rollback, which
is the exact merge commit to revert. A record missing
any field is returned, not accepted. Repurposing the
delegation to fake a pass, hide an undelegated
subject, widen the scope silently, deepen the chain
silently, or carry state is forbidden. No data,
threshold, or effect is invented here; an undelegated
claim stays unbuilt. An assessment without a manager
verdict changes nothing and receives no credit; a
pending pull request never moves a tally.

## 5. Delegation verification, every change

Delegation is per surface, never per subject in
isolation, in FA and EN, light and dark.

- Every delegation answer actually takes effect with
  its declared variant and semantics: the declared
  delegator, delegate, source, subject, act, scope,
  limits, chain, sub-delegation rule, validity, and
  verification are present at that call site, verified
  in the rendered layout, not assumed from the control
  name.
- The result is announced with its delegator,
  delegate, subject, and validity; delegated, revoked
  or expired, and never delegated read in words, and
  empty, loading, and failed states are named, never a
  standing subject dressed as replaced, a bare dash, a
  hidden hint, or a silently swallowed read.
- A destructive act on the delegation is provably
  stated before commit with focus on Cancel, including
  the downstream cascade, and a delegated subject
  provably names its standing beside the control.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together,
  chain order stays delegator to delegate, and no
  delegated/revoked, delegator/delegate, or
  remaining/elapsed pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no delegator,
  delegate, subject, act, chain, validity,
  consequence, or action is hidden, clipped, or pushed
  into page horizontal scroll, and actions keep the
  32/44 floors.
- Delegator, delegate, subject, act, and validity read
  from words beside the delegation; removing colour
  and badge styling loses no information.
- Focus survives update and re-render; delegation
  controls are reachable by keyboard with effect
  announced, a destructive edit confirms with focus on
  Cancel, and the delegation change never strands
  focus or removes its value.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under
  reduced-motion, delegation transitions still without
  moving content.

A surface that cannot be verified is recorded as
unverified with its owner and next step, never rounded
up to a pass. Green CI alone is never delegation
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
   delegation treatment and the pilot surface in one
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
  are wired today. Delegation state and empty text follow
  the same standard; no delegation word is baked into
  markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end
  detail drawer; the separate detail page is removed;
  dialog is only for confirmation or a limited form.
  Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. The delegation
  surface inside that drawer follows this process, and
  closing the drawer returns focus to the invoking
  action. This is a decision, not an implementation
  claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy`
  block acceptance in every section until closed with
  merged evidence. No delegation change waives either
  gate; a destructive delegation action still confirms
  with focus on Cancel, and a busy action still
  announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no delegation
  surface labels a subject delegated or not delegated
  from an invented comparison, and no bulk-delegation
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
| SC9 copy keys, 62 | 0 wired |

Unlike denominators are never added, averaged, or turned
into one delegation score. The delegation change names
the single denominator it moves; moving a tally requires
merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 delegator, delegate, and identity in words, C4
scope, limits, chain, sub-delegation, validity, trust,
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
Ownership is the only pass; family and semantics,
delegator and delegate identity, scope, limits, chain
and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because
desired-state relay, rollback arming, peer warn words,
signature verification, one token permission, session
return, and both-endpoint consent read in words while
delegator, delegate, chain, sub-delegation rule, scope
narrowing, accountability, and revocation cascade never
appear, with unknown, loading, and failed collapsed into
absences and no forced-colors layer, while both P0 gates
and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| DLG1 | Manager verdict adopting this delegation process | Manager, UI/UX |
| DLG2 | One delegation family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| DLG3 | Delegator, delegate, source, subject, act, scope, limits, chain and depth, sub-delegation rule, verifier, validity, verification, renewal, revocation cascade, accountability, and consequence declared for every variant, FA and EN | Frontend #1, Backend |
| DLG4 | Delegator, delegate, source, subject, act, scope, limits, chain, validity, and verification in words beside the subject, never a silent delegation or vanished toast | Frontend #1, QA |
| DLG5 | Unknown, loading, and failed delegation states named, subject and downstream standing or not | Frontend #2, Backend |
| DLG6 | Direction parity visual/DOM/tab/assistive, chain order both directions | Frontend #2, UI/UX |
| DLG7 | One control pattern per variant, consequence and cascade before commit, focus survival | Frontend #1, QA |
| DLG8 | Delegation state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| DLG9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| DLG10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next desired-state, peer,
signing, token, operator, or endpoint delegation change
so variant, delegator, delegate, source, subject, act,
scope, limits, chain, sub-delegation, validity,
verification, renewal, and revocation cascade apply from
the start. It takes its exact place after a fresh manager
verdict; the design-docs index update remains last, after
a recount.
