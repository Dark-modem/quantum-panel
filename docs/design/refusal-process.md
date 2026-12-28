# Refusal process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (refusal presentation,
naming, variants, subject and act identity,
acknowledgement, keyboard and touch behaviour, and
visual acceptance).
Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`.
This document governs every refusal relied on by an
operator — a named authority or system not permitting
a named act, and the proof that the act was refused
rather than declined, rejected as unfit, cancelled,
deferred, expired, or merely failed: the refusing
authority, the actor who attempted or requested the
act, the subject and exact act refused, the rule or
policy basis, the scope and limits, the reason given,
the effect and what remains permitted, any alternative
or recourse, whether and when the act may be attempted
again, who is notified, the proof and acknowledgement,
and what happens when refusal is partial, conditional,
repeated, lifted, appealed, or never established.
It is distinct from decline, rejection, cancellation,
dismissal, deferral, opt-out, withdrawal, consent,
permission, authority, delegation, acknowledgement,
notification, escalation, de-escalation, remedy,
recovery, deterioration, expiry, and deletion: decline
is an actor deliberately not accepting a named thing
not yet accepted, rejection judges a submitted thing
unfit, cancellation stops work already accepted or in
progress, dismissal removes a surface, deferral
postpones a decision, opt-out leaves an ongoing
arrangement, and consent grants permission, while
refusal governs an authority or system not permitting
a named act — its exact refusing authority, actor,
subject, act refused, rule basis, scope, reason,
effect, alternative or recourse, re-attempt rule,
notification, quantifier (this one, each, both, all,
or none), proof, owner, acknowledgement, residual
obligation, lifting, exit, and what it does not cover.
A failed request is never by itself refusal, a timeout
is never by itself refusal, silence from a peer is
never refusal, a disabled control is never by itself
refusal, a validation error is rejection rather than
refusal unless Backend publishes otherwise, and an
operator pressing Cancel is decline or cancellation,
never the system refusing. An authority can refuse one
act and permit another, refuse for one subject and not
its downstream consumers, and refuse an optional act
while an existing obligation remains fully in force;
absence of a refusal statement is never proof that the
act was permitted, declined, or still open unless the
authority, subject, act, scope, and decision
denominator is named. Two refusal claims derived from
one click, poll, or push are never independent claims.
A private key, token, recovery code, or secret beside
the refusal result is never refusal text and is never
re-shown. It changes no surface, implements nothing,
waives no gate, and claims no sign-off. Open pull
requests are pending and receive no credit; only
merged `dev` evidence counts.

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
| Refusal presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared refusal treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Refusing authority, actor, subject, act refused, rule basis, scope, limits, reason, effect, alternative or recourse, re-attempt rule, notification, proof, owner, acknowledgement, residual obligation, lifting, exit, verification, and consequence semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies
and does not own a fix. UI/UX does not implement panel
code unless a manager task explicitly expands scope.
Backend publishes the refusing authority, actor,
subject, act refused, rule basis, scope, limits,
reason, effect, alternative or recourse, re-attempt
rule, notification, proof, owner, acknowledgement,
residual obligation, lifting, exit, and verification;
UI/UX states how that refusal is presented, named, and
reached. Neither may invent the other's half: the
refusal surface never states refused, partially
refused, or not refused that Backend did not publish,
and no refusal is derived from a failed fetch, a
timeout, a disabled control, a raw error string, or a
guess that silence means no. Credential and
server-token refusal semantics stay with DevOps;
Backend publishes the operator-facing refusal fact.

## 2. Refusal on merged `dev` today

No refusal component ships, and an authority saying no
is rebuilt per surface under competing words. Across
the twenty-one panel script, markup, and style files
checked on merged `dev`, `refusal` appears zero times,
`refuse` 21, `refused` 9, `refus` 24, `reject` 38,
`declin` zero, `dismiss` 12, `cancel` 117, `forbidden`
zero, `denied` 7, `not allowed` 5, `permission` 8, and
`forced-colors` zero; whether a negative outcome is a
refusal of a named act, a validation rejection, an
operator decline, a cancellation, or a failed operation
is carried by adjacency and local labels, and no
surface names the refusing authority, actor, subject,
act refused, rule basis, scope, reason, effect,
alternative or recourse, re-attempt rule, notification,
proof, owner, residual obligation, and what the refusal
does not cover beside the control it stands over.

Safety refusal is the broadest grammar and still only
a sentence. A failed artifact check honestly refuses
the update (`app.js:5297`), a taken port is refused
with its owner named (`app.js:6967`), saving artifacts
is refused until a signing key is configured
(`app.js:13724`), and the mesh carrier allocation
refuses conflicts (`mesh.js:152`). Yet no surface names
who may lift the refusal, what remains permitted, what
alternative exists, or when the act may be attempted
again, so refused, blocked, and merely unconfigured
share one sentence and the operator cannot tell a
permanent no from a not-yet.

Server refusal is a second grammar, carried in code
comments rather than operator words. The server
refuses a destructive call that still has dependants
(`topology.js:1698`, `1765`), refuses a delete only
while a tunnel of its own inventory stands
(`topology.js:1743`), and inventory the server itself
refuses on is named only in a comment
(`topology.js:1186`). Yet the operator surface does
not name the refusing authority, the dependants that
block the act, or the recourse, so a refused delete, a
failed delete, and a delete never attempted share one
absence.

Permission collapse is a third grammar, distinct
refusals flattened into one label. A 403, a 404, a
cannot-see error, and a rate limit all collapse to
"Permission insufficient" (`app.js:4947`), revoked
agents can never connect again (`app.js:642`), port 22
is not allowed (`app.js:662`, `index.html:3711`), and
an unverified operator override is labelled in
`<bdi>` (`meshtabs.js:67`). Yet no surface separates
refused-by-policy from not-found, rate-limited, or
revoked, names the rule basis, or states the recourse,
so the operator is told no without being told which no
or what would change it.

Log classification is a fourth grammar, refusal as a
regex rather than a fact. Error and warn levels match
`refus` and `denied` inside log text (`app.js:4659`,
`4660`), some updates were refused in FA/EN copy
(`i18n-fa.js:3569-3570`), and a service that refuses
the connection is taken out (`index.html:3991`). These
are honest signals, but they do not name the refusing
authority, the act refused, or the residual obligation,
so a refused connection, a refused update, and a log
line containing the word share one colour and the
operator is blamed for a no they never chose.
`title=` appears 117 times across the checked files
with no declared rule for which refusal explanation a
surface uses.

## 3. The refusal contract

- **Refusal must earn its place.** The refusal surface
  is presented only when it names a real,
  Backend-published refusing authority, actor, subject,
  act refused, rule basis, scope, limits, reason,
  effect, alternative or recourse, re-attempt rule,
  notification, refusal proof, owner, acknowledgement,
  residual obligation, lifting, exit, verifier,
  verification, and consequence, and a manager verdict
  records why that variant, rather than a state word, an
  error label, or direct labelling, carries the
  meaning. Refusal never creates a refused, partially
  refused, permitted, or declined subject Backend did
  not publish, never substitutes for a heading, caption,
  or empty state, and operational status is never
  carried by the refusal alone. Inventing the refusal
  dialect per section, and calling refusal, decline,
  rejection, cancellation, dismissal, deferral, failure,
  and silence the same refusal without declared
  semantics, are forbidden.
- **One family, named variants, declared semantics.**
  Refusal is exactly one of: policy refusal (named rule
  does not permit the named act); safety refusal (act
  refused until a named safety condition holds);
  conflict refusal (act refused because a named holder
  or dependant stands); credential refusal (act refused
  for want of a named credential or scope, DevOps
  semantics); revoked refusal (subject's standing was
  withdrawn and the act is refused permanently or until
  a named reinstatement); partial refusal (named part
  refused, remainder permitted or still open);
  conditional refusal (refusal holds only under the
  named condition); repeated refusal (same act attempted
  again under its re-attempt rule and refused again);
  refusal lifted (authority now permits the act, prior
  refusal still named); declared not refusal — rejection
  (submitted thing judged unfit); declared not refusal —
  decline or cancellation (actor's own no); or internal
  handling declared as not refusal (failure, timeout,
  expiry, silence, or rate limit with no authority
  decision). Each variant states its refusing authority,
  actor, subject, act refused, rule basis, scope,
  limits, reason, effect, alternative or recourse,
  re-attempt rule, notification, proof, owner,
  acknowledgement, residual obligation, lifting, exit,
  and verification in the same declaration and is never
  a second badge, toast, or bare dash in refusal
  clothing.
- **Refusal never shrinks silently.** A refusal of one
  act never by itself discharges the wider question:
  every refusal names what was not permitted, what
  remains permitted or open, and who still owes the
  remainder, a partial refusal is named partial in
  words, and a downstream acknowledgement never
  discharges an upstream residual obligation early. A
  refusal wider than the declared scope, an
  unacknowledged effect, or an act refused outside the
  published rule is exceeded or still open, named in
  words, and never silently clamped to the matched part.
- **Refused, partially refused, and not refused are
  three facts.** Refused names the same authority not
  permitting the named act inside its scope and limits,
  including every downstream consumer the effect
  reaches; partially refused names the part not
  permitted and the part permitted or still open; and
  not refused names an act permitted, declined,
  rejected, cancelled, deferred, expired, or never
  attempted. Conditionally refused, repeatedly refused,
  refusal lifted, refusal appealed, undetermined,
  unreported, replaced, and not applicable are further
  distinct facts. Each is named in words and never
  collapsed into one badge, toast, dash, disabled
  control, or error signal. A refused act is never
  merely hidden, skipped, rejected by a validator,
  declined by the operator, or absent, refusal is never
  inferred from silence, a timeout, or a vanished
  surface alone, and a notified party is never the owner
  by adjacency.
- **Authority and act refused are stated in words, never
  a silent refusal.** Every surface names its refusing
  authority, the actor, the subject, the act refused,
  the rule basis, the scope and limits, the reason, the
  effect, the alternative or recourse, the re-attempt
  rule, the notification, the refusal proof, the owner,
  the acknowledgement, the residual obligation, the
  verifier, the refusal time, the exit, the
  verification, and who owns the subject while
  acknowledgement is pending, in FA and EN where the
  surface does not already name them ("this authority
  refused this named act under this rule; effect,
  recourse and re-attempt named beside it", "refused for
  this scope; residual obligation and exit named beside
  it"), and any badge or toast only reinforces the word.
  Authority, actor, subject, act refused, scope, effect,
  proof, owner, and acknowledgement are Backend facts
  and are never decided by a browser timer, a log regex,
  a cached fetch, or colour alone; `title` alone is
  never the criteria, and card, table, and inspector
  never disagree about the authority, act refused,
  scope, or result. Acting on behalf is disclosed beside
  the act, never dressed as the actor's own decision,
  and the result outlives its toast beside the subject,
  without ever re-showing a secret.
- **Consequence is stated before commit.** Attempting
  an act whose refusal strands consumers, forfeits a
  recovery path, leaves a finding unremedied, revokes
  standing, or notifies another party states that fate,
  what obligation remains downstream, when the act
  stops being attemptable, what alternative or later
  recourse exists, and what cannot be lifted before the
  operator commits, confirms with focus on Cancel where
  the act is destructive, and never hides fate behind a
  generic confirm; an act that merely remains permitted
  states its standing with the same prominence, and no
  surface lets the operator discover loss from a later
  absence.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable authority, actor, subject,
  act refused, scope, proof evidence, or refusal result
  is named in words and never a bare dash, a hidden
  hint, an empty status, or a silently swallowed fetch;
  a failed refusal read or write names the act attempted,
  whether the authority's decision was recorded, whether
  the subject and its downstream consumers still stand
  and what residual obligation remains, and the retry or
  escalation, and never leaves an unattempted act dressed
  as refused or a failed request dressed as a decision,
  and a state shown before a fresh read is labelled with
  its read time. State text follows the single copy
  system in section 7.
- **One control pattern per variant.** Each variant
  declares one action pattern — attempt, attempt with
  alternative, attempt part, appeal, request lifting,
  defer, or read-only declaration — with its keyboard
  model stated once; destructive and coexisting acts are
  never one unlabelled button, and the same fact is
  never a button in one surface and a silent switch in
  another without a verdict recording why. Attempting
  states whether refusal applies immediately or on
  restart, what it interrupts or leaves unchanged, what
  obligation remains, and what the recourse path is or
  that none exists, before the operator commits. Escape,
  backdrop click, and close controls never silently
  become refusal.
- **Defaults and absence keep their meaning.** Refused,
  partially refused, conditionally refused, repeatedly
  refused, refusal lifted, not refused, rejected,
  declined, cancelled, deferred, undetermined, exceeded,
  exited, unreported, expired, and not applicable are
  different facts, each named in words; none is encoded
  only as 0, an empty field, a missing row, a bare dash,
  a greyed card, a vanished toast, or a default the
  browser supplies. A changed scope, rule basis, effect,
  re-attempt rule, or verification is never changed
  silently: the current rule and scope and the rule and
  scope that will apply are both named before saving,
  and an empty or invalid reason is rejected in words
  where a reason is required, never parsed into no
  authority, not-refused, or a default refusal rule.
  Where no reason can be given, that absence is named
  rather than filled with a generic label.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published authority, actor, subject,
  act refused, scope, and resulting state; elapsed
  attempt time is named with its clock and never
  silently replaces the decision window, the refusal
  result is never shown without its authority, subject,
  act refused, and scope, and a secret beside the refusal
  result is never refusal text. Card, table, map,
  inspector, and event log carry the same authority,
  subject, act refused, scope, and result, or name why
  they differ.
- **Type and colour come from tokens only.** Refusal text
  is set from the declared token at or above the 12px
  floor, selected geometry comes from spacing tokens, and
  literal sizes are retired. Refused, partially refused,
  undetermined, exceeded, expired, and exited states are
  never carried by accent colour, badge, dot, ring, greyed
  row, or glyph alone; the state reads in words.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree
  in FA/RTL and EN/LTR; technical subject names and values
  stay one token isolated in `<bdi>` under Q4, refusal
  words stay with them, refusal order reads act to
  authority to effect in both directions, and no mirroring
  reverses refused and permitted, authority and actor,
  upstream and downstream, Iran and foreign, or scope and
  elapsed attempt time. Fixed agent order under D4 is
  never re-sorted by refusal.
- **Refusal keeps its identity and actions.** Each surface
  names its authority and act refused in words; refusal,
  fate, and result are stated beside them and never by
  colour or glyph alone, and any action inside or beside
  the refusal result is a real control keeping the 32px
  fine-pointer and 44px touch floors. No criteria, reason,
  or result is reachable only by hover, `title`, or a toast
  that has already vanished.
- **Size and refusal are declared.** The refusal result
  wraps with its surface without clipping authority, actor,
  subject, act refused, scope, evidence, consequence, or
  actions at 1440/1024/768/375 and 200% zoom, never pushes
  the page into horizontal scroll, and a truncating history
  is a named variant with a keyboard-reachable path to the
  full refusal list, never an omitted row alone. In
  forced-colors, authority and act-refused identity and
  state survive in system colours and words; under
  reduced-motion, state changes still without moving
  content or implying a decision that did not happen.

## 4. Proposal gate

Every refusal change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
state word, an error label, or direct labelling cannot
carry the meaning as well; the refusing authority, actor,
subject, act refused, rule basis, scope, limits, reason,
effect, alternative or recourse, re-attempt rule,
notification, refusal proof, owner, acknowledgement,
residual obligation, lifting, exit, verification anchor,
and consequence semantics as published by Backend,
including what happens on silence, decline, failure,
compromise, loss, expiry, replacement, partial or
conditional refusal, and escalation and when the refusal
takes effect; the variant and its control pattern and
refused/partially-refused/not-refused standard; the
surfaces and sections affected; the authority, subject,
act refused, scope, and call-site denominator counted on
merged `dev` before the change, script-injected markup
included; refusal wording in FA and EN; truncation, wrap,
and scroll behaviour; direction behaviour in FA/RTL and
EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the
exact merge commit to revert. A record missing any field
is returned, not accepted. Repurposing refusal to fake a
decision, hide a still-permitted act, widen the refusal
silently, shrink the residual obligation silently, or
carry state is forbidden. No data, threshold, or effect is
invented here; a still-permitted claim stays unbuilt. An
assessment without a manager verdict changes nothing and
receives no credit; a pending pull request never moves a
tally.

## 5. Refusal verification, every change

Refusal is per surface, never per subject in isolation,
in FA and EN, light and dark.

- Every refusal answer actually takes effect with its
  declared variant and semantics: the declared refusing
  authority, actor, subject, act refused, rule basis,
  scope, limits, reason, effect, alternative or recourse,
  re-attempt rule, notification, refusal proof, owner,
  acknowledgement, residual obligation, and verification
  are present at that call site, verified in the rendered
  layout, not assumed from the control name.
- The result is announced with its authority, subject, act
  refused, and scope; refused, partially refused, and not
  refused read in words, and empty, loading, and failed
  states are named, never an unattempted act dressed as
  refused or a failed request dressed as a decision, a
  bare dash, a hidden hint, or a silently swallowed read.
- A destructive act on the refusal is provably stated
  before commit with focus on Cancel, including the
  downstream residual obligation, and a still-permitted act
  provably names its standing beside the control.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together,
  refusal order stays act to authority to effect, and no
  refused/permitted, authority/actor, or scope/elapsed pair
  is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no authority, actor,
  subject, act refused, scope, evidence, consequence, or
  action is hidden, clipped, or pushed into page horizontal
  scroll, and actions keep the 32/44 floors.
- Authority, subject, act refused, and scope read from words
  beside the refusal; removing colour and badge styling
  loses no information.
- Focus survives update and re-render; refusal controls are
  reachable by keyboard with effect announced, Escape and
  close do not silently refuse, a destructive edit confirms
  with focus on Cancel, and the refusal change never strands
  focus or removes its value.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion, refusal
  transitions still without moving content.

A surface that cannot be verified is recorded as
unverified with its owner and next step, never rounded up
to a pass. Green CI alone is never refusal acceptance, and
code reading alone never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, control pattern, and state standard before
   the verdict, not after.
3. **Implement** — Frontend #1 changes the shared refusal
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2
   adopts in its own sections. Variant, semantics, effect,
   and parity change together, never the surface now and
   parity later.
4. **Verify** — QA re-checks every named surface by
   keyboard, in forced-colors, across collapse widths and
   both directions; the denominator never silently shrinks,
   and a removed dialect needs scripted proof of no
   consumption on the merged tree, including dynamically
   built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard
   result; the manager gives the final verdict and exact
   merge order.
6. **Re-measure** — after the merge wave, affected tallies
   are re-measured on the same denominators; screenshots are
   re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*`
  keys and exact FA/EN text of #77 are the single source
  for state text. No parallel system, synonymous key, or
  new hardcoded text may be created. Implementation wires
  the same 62 keys, adds `tuNoVitals` with the approved
  #200 text, and removes the 29 dead keys only after proof
  of no consumption, with tests. Frontend #1 and Frontend #2
  execute in their own sections; UI/UX owns text and
  acceptance; QA verifies. Zero of 62 keys are wired today.
  Refusal state and empty text follow the same standard; no
  refusal word is baked into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is
  only for confirmation or a limited form. Frontend #1 owns
  both the drawer shell and the agent-detail connection;
  UI/UX owns text and acceptance; QA verifies; Frontend #2
  owns drawer connection only in its own sections. The
  refusal surface inside that drawer follows this process,
  and closing the drawer returns focus to the invoking
  action. This is a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No refusal change waives either gate; a
  destructive refusal action still confirms with focus on
  Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no refusal surface labels
  an act refused or not refused from an invented scope or
  re-attempt comparison, and no bulk-refusal pattern is
  introduced under D1.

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
into one refusal score. The refusal change names the single
denominator it moves; moving a tally requires merged
evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 authority and act-refused identity in words, C4
refusing authority, actor, subject, act refused, rule
basis, scope, reason, effect, alternative or recourse,
re-attempt rule, notification, proof, acknowledgement,
residual obligation, and named states stated, C5 direction
and values honest in FA/RTL and EN/LTR, C6 keyboard, touch,
RTL, and forced-colors, C7 P0 gate closed, C8 screenshot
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
Ownership is the only pass; family and semantics, authority
and act-refused identity, refusing authority, actor,
subject, act refused, rule basis, scope, reason, effect,
alternative or recourse, re-attempt rule, notification,
proof, owner, acknowledgement and named states, direction,
and keyboard/touch/RTL/forced-colors are partial because
safety refusals, server refusals in comments, permission
collapse, and log classification read in words while
refusing authority, actor, subject, act refused, rule
basis, scope, reason, effect, alternative or recourse,
re-attempt rule, notification, proof, owner,
acknowledgement, and residual obligation never appear
together, with unknown, loading, and failed collapsed into
absences and no forced-colors layer, while both P0 gates
and screenshot evidence fail in every section. Screenshots
are **0/108**; no section acceptance, compliance, or
sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| RFS1 | Manager verdict adopting this refusal process | Manager, UI/UX |
| RFS2 | One refusal family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| RFS3 | Refusing authority, actor, subject, act refused, rule basis, scope, limits, reason, effect, alternative or recourse, re-attempt rule, notification, proof, owner, acknowledgement, residual obligation, lifting, exit, verification, and consequence declared for every variant, FA and EN | Frontend #1, Backend |
| RFS4 | Authority, subject, act refused, and scope in words beside the subject, never a silent refusal or collapsed permission label | Frontend #1, QA |
| RFS5 | Unknown, loading, and failed refusal states named, decision recorded or not | Frontend #2, Backend |
| RFS6 | Direction parity visual/DOM/tab/assistive, act-to-authority-to-effect order both directions | Frontend #2, UI/UX |
| RFS7 | One control pattern per variant, consequence and exit before commit, focus survival | Frontend #1, QA |
| RFS8 | Refusal state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| RFS9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| RFS10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next safety-refusal,
server-refusal, permission, credential, revocation,
update, or delete change so variant, refusing authority,
actor, subject, act refused, rule basis, scope, reason,
effect, alternative or recourse, re-attempt rule,
notification, proof, owner, acknowledgement, and residual
obligation apply from the start. It takes its exact place
after a fresh manager verdict; the design-docs index update
remains last, after a recount.
