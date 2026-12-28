# Decline process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (decline presentation,
naming, variants, subject and offer identity,
acknowledgement, keyboard and touch behaviour, and
visual acceptance).
Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`.
This document governs every decline relied on by an
operator — a named actor deliberately not accepting a
named request, offer, invitation, recommendation, or
optional action, and the proof that the non-acceptance
was an explicit decision rather than cancellation,
dismissal, deferral, silence, expiry, or failure: the
actor who declines, the party or system that made the
request or offer, the subject and exact thing declined,
the scope and limits, whether a reason is required,
optional, or not collected, the effect and what remains
available, any alternative accepted instead, whether
and when the matter may be presented again, who is
notified, the proof and acknowledgement, and what
happens when decline is partial, conditional, repeated,
withdrawn, refused by policy, or never established.
It is distinct from cancellation, dismissal, deferral,
rejection, refusal, opt-out, withdrawal, consent,
permission, authority, delegation, acknowledgement,
notification, escalation, de-escalation, remedy,
recovery, deterioration, decline in quality or quantity,
expiry, and deletion: cancellation stops work already
accepted or in progress, dismissal removes a surface,
deferral postpones a decision, rejection judges a
submitted thing unfit, refusal is a system or authority
not permitting an act, opt-out leaves an ongoing
arrangement, and consent grants permission, while
decline governs the actor's deliberate non-acceptance
of a named thing not yet accepted — its exact actor,
requester or offerer, subject, thing declined, scope,
reason rule, effect, alternative, re-presentation rule,
notification, quantifier (this one, each, both, all, or
none), proof, owner, acknowledgement, residual
obligation, withdrawal, exit, and what it does not
cover. Closing a dialog is never by itself decline,
pressing Cancel in a confirmation is never by itself
decline of the underlying offer, dismissing a toast is
never by itself decline of its subject, choosing Not
Now is deferral rather than decline unless Backend
publishes otherwise, silence is never decline, a timer
expiring is never decline, and a failed request is
never an actor declining. An actor can decline one
recommendation and accept another, decline for one
subject and not its downstream consumers, and decline
an optional action while an existing obligation remains
fully in force; absence of a decline statement is never
proof that the thing was accepted, refused, or still
open unless the actor, subject, thing offered, scope,
and decision denominator is named. Two decline claims
derived from one click, poll, or push are never
independent claims. A private key, token, recovery
code, or secret beside the decline result is never
decline text and is never re-shown. It changes no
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
| Decline presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared decline treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Actor, requester or offerer, subject, thing declined, scope, limits, reason rule, effect, alternative, re-presentation rule, notification, proof, owner, acknowledgement, residual obligation, withdrawal, exit, verification, and consequence semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies
and does not own a fix. UI/UX does not implement panel
code unless a manager task explicitly expands scope.
Backend publishes the actor, requester or offerer,
subject, thing declined, scope, limits, reason rule,
effect, alternative, re-presentation rule, notification,
proof, owner, acknowledgement, residual obligation,
withdrawal, exit, and verification; UI/UX states how
that decline is presented, named, and reached. Neither
may invent the other's half: the decline surface never
states declined, partially declined, or not declined
that Backend did not publish, and no decline is derived
from a closed dialog, a dismissed toast, a Cancel
button, a Not Now choice, an expired timer, a disabled
control, or a guess that silence means no.

## 2. Decline on merged `dev` today

No decline component ships, and deliberate
non-acceptance is rebuilt per surface under competing
words. Across the twenty-one panel script, markup, and
style files checked on merged `dev`, `declin` appears
zero times, `refus` 24, `reject` 38, `dismiss` 12,
`cancel` 117, `skip` 30, `not now` 2, `later` 6,
`ignore` 14, `opt out` zero, `opt-out` zero, and
`forced-colors` zero; whether a negative answer is a
decline of a named offer, cancellation of a dialog,
dismissal of a surface, deferral, a system refusal, or
a failed operation is carried by adjacency and local
labels, and no surface names the actor, requester or
offerer, subject, thing declined, scope, reason rule,
effect, alternative, re-presentation rule, notification,
proof, owner, residual obligation, and what the decline
does not cover beside the control it stands over.

The confirmation dialog is the broadest grammar and
still only a boolean. `entConfirm` honestly presents a
title, body, and named affirmative action and resolves
false for its negative button, close button, backdrop,
or modal cleanup (`app.js:249-270`), so an operator can
avoid committing the act in front of them. Yet the
same false covers declining a recommendation,
cancelling a destructive operation, closing by
accident, and abandoning the question; no surface names
what offer remains open, whether it will be presented
again, who was told, or what obligation survives, so
declined, cancelled, dismissed, and undecided share one
boolean and closing is read as a decision.

Onboarding is a second grammar, deferral and dismissal
collapsed into one stored flag. The card honestly
offers Open Setup, Not Now, and Dismiss in words
(`app.js:1087-1091`), and it appears only when nothing
is configured and the stored done flag is absent
(`app.js:9365-9372`). Yet Not Now and the close control
both call the same hide function and write the same
`quantum_onb_done` value (`app.js:9376-9377`), so
postponing setup, declining setup, and merely closing
the card become indistinguishable and none names when,
if ever, setup may be offered again.

Toast dismissal is a third grammar, removal of a
message with no decision account. A toast honestly has
a labelled Dismiss button, removes itself when chosen,
and also removes itself when its lifetime expires
(`app.js:52-61`). Yet no surface names whether the
operator declined the action or finding inside the
toast, merely cleared the message, or never saw it
before expiry; the subject, residual obligation, and
next presentation disappear with the toast, so seen,
declined, deferred, and missed share one disappearance.

System refusal and rejection are a fourth grammar, an
authority or validator saying no rather than an actor
declining. A failed artifact check refuses an update
(`app.js:5297`), a taken port is refused with its owner
named (`app.js:6967`), saving artifacts is refused
until a signing key is configured (`app.js:13724`), and
invalid input is rejected before an API call
(`app.js:4248`, `app.js:4389`). These are honest safety
and validation outcomes, but they do not name an actor
choosing not to accept an offer, an alternative, or a
re-presentation rule, so system refusal, validation
rejection, and operator decline share negative wording
and the operator is blamed for a no they never chose.
`title=` appears 117 times across the checked files
with no declared rule for which decline explanation a
surface uses.

## 3. The decline contract

- **Decline must earn its place.** The decline surface
  is presented only when it names a real,
  Backend-published actor, requester or offerer,
  subject, thing declined, scope, limits, reason rule,
  effect, alternative, re-presentation rule,
  notification, decline proof, owner, acknowledgement,
  residual obligation, withdrawal, exit, verifier,
  verification, and consequence, and a manager verdict
  records why that variant, rather than a state word, a
  Cancel label, or direct labelling, carries the
  meaning. Decline never creates a declined, partially
  declined, accepted, or refused subject Backend did
  not publish, never substitutes for a heading, caption,
  or empty state, and operational status is never
  carried by the decline alone. Inventing the decline
  dialect per section, and calling decline, cancellation,
  dismissal, deferral, rejection, refusal, opt-out, and
  silence the same decline without declared semantics,
  are forbidden.
- **One family, named variants, declared semantics.**
  Decline is exactly one of: decline request (named
  actor does not accept a named request); decline offer
  or invitation; decline recommendation (advice not
  adopted, underlying finding still named); decline
  optional action (action not taken, existing state and
  obligation unchanged); partial decline (named part
  declined, remainder accepted or still open); decline
  with alternative (named thing declined and named
  substitute accepted); conditional decline (decline
  takes effect only under the named condition);
  repeated decline (same thing presented again under
  its re-presentation rule and declined again); declared
  not decline — deferral (decision postponed to a named
  time or trigger); declared not decline — cancellation
  or dismissal (work stopped or surface removed, offer
  state separately named); or internal handling declared
  as not decline (system refusal, validation rejection,
  expiry, silence, or failure with no actor decision).
  Each variant states its actor, requester or offerer,
  subject, thing declined, scope, limits, reason rule,
  effect, alternative, re-presentation rule,
  notification, proof, owner, acknowledgement, residual
  obligation, withdrawal, exit, and verification in the
  same declaration and is never a second badge, toast,
  or bare dash in decline clothing.
- **Decline never shrinks silently.** Closing a dialog,
  dismissing a toast, choosing Not Now, letting a timer
  expire, or navigating away never by itself discharges
  the decline question: every decline names what was not
  accepted, what remains accepted or open, and who still
  owes the remainder, a partial decline is named partial
  in words, and a downstream acknowledgement never
  discharges an upstream residual obligation early. A
  decline wider than the declared scope, an
  unacknowledged effect, or a thing declined outside the
  published offer is exceeded or still open, named in
  words, and never silently clamped to the matched part.
- **Declined, partially declined, and not declined are
  three facts.** Declined names the same actor explicitly
  not accepting the named thing inside its scope and
  limits, including every downstream consumer the effect
  reaches; partially declined names the part not accepted
  and the part accepted or still open; and not declined
  names a thing accepted, deferred, cancelled, dismissed,
  expired, withdrawn by its offerer, or never decided.
  Conditionally declined, repeatedly declined, decline
  withdrawn, decline refused by policy, undetermined,
  unreported, replaced, and not applicable are further
  distinct facts. Each is named in words and never
  collapsed into one badge, toast, dash, disabled
  control, or success signal. A declined thing is never
  merely closed, hidden, skipped, rejected by a
  validator, refused by the system, or absent, decline
  is never inferred from silence, a timer, or a vanished
  surface alone, and a notified party is never the owner
  by adjacency.
- **Actor and thing declined are stated in words, never
  a silent decline.** Every surface names its actor, the
  requester or offerer, the subject, the thing declined,
  the scope and limits, the reason rule and any reason
  actually collected, the effect, the alternative, the
  re-presentation rule, the notification, the decline
  proof, the owner, the acknowledgement, the residual
  obligation, the verifier, the decline time, the exit,
  the verification, and who owns the subject while
  acknowledgement is pending, in FA and EN where the
  surface does not already name them ("this actor
  declined this named thing; effect, alternative and
  re-presentation named beside it", "declined for this
  scope; residual obligation and exit named beside it"),
  and any badge or toast only reinforces the word. Actor,
  requester or offerer, subject, thing declined, scope,
  effect, proof, owner, and acknowledgement are Backend
  facts and are never decided by a browser timer, a toast
  comparison, a cached fetch, or colour alone; `title`
  alone is never the criteria, and card, table, and
  inspector never disagree about the actor, thing
  declined, scope, or result. Acting on behalf is
  disclosed beside the act, never dressed as the actor's
  own decision, and the result outlives its toast beside
  the subject, without ever re-showing a secret.
- **Consequence is stated before commit.** Declining
  where non-acceptance strands consumers, forfeits a
  recovery path, leaves a finding unremedied, suppresses
  future presentation, or notifies another party states
  that fate, what obligation remains downstream, when
  the offer stops being available, what alternative or
  later reconsideration exists, and what cannot be
  withdrawn before the operator commits, confirms with
  focus on Cancel where the act is destructive, and never
  hides fate behind a generic confirm; a thing that
  merely remains open states its standing with the same
  prominence, and no surface lets the operator discover
  loss from a later absence.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable actor, requester or offerer,
  subject, thing declined, scope, proof evidence, or
  decline result is named in words and never a bare dash,
  a hidden hint, an empty status, or a silently swallowed
  fetch; a failed decline read or write names the thing
  offered, whether the actor's decision was recorded,
  whether the subject and its downstream consumers still
  stand and what residual obligation remains, and the
  retry or escalation, and never leaves an undecided
  thing dressed as declined or a closed surface dressed
  as a decision, and a state shown before a fresh read is
  labelled with its read time. State text follows the
  single copy system in section 7.
- **One control pattern per variant.** Each variant
  declares one action pattern — decline, decline with
  alternative, decline part, defer, cancel, dismiss, or
  read-only declaration — with its keyboard model stated
  once; destructive and coexisting acts are never one
  unlabelled button, and the same fact is never a button
  in one surface and a silent switch in another without
  a verdict recording why. Declining states whether it
  applies immediately or on restart, what it interrupts
  or leaves unchanged, what obligation remains, and what
  the reconsideration path is or that none exists, before
  the operator commits. Escape, backdrop click, and close
  controls never silently become decline.
- **Defaults and absence keep their meaning.** Declined,
  partially declined, conditionally declined, repeatedly
  declined, decline withdrawn, not declined, deferred,
  cancelled, dismissed, system-refused, rejected,
  undetermined, exceeded, exited, unreported, expired,
  and not applicable are different facts, each named in
  words; none is encoded only as 0, an empty field, a
  missing row, a bare dash, a greyed card, a vanished
  toast, or a default the browser supplies. A changed
  scope, reason rule, effect, re-presentation rule, or
  verification is never changed silently: the current
  rule and scope and the rule and scope that will apply
  are both named before saving, and an empty or invalid
  reason is rejected in words where a reason is required,
  never parsed into no actor, not-declined, or a default
  decline rule. Where no reason is required, none is
  demanded as the price of saying no.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published actor, requester or offerer,
  subject, thing declined, scope, and resulting state;
  elapsed presentation time is named with its clock and
  never silently replaces the decision window, the decline
  result is never shown without its actor, subject, thing
  declined, and scope, and a secret beside the decline
  result is never decline text. Card, table, map,
  inspector, and event log carry the same actor, subject,
  thing declined, scope, and result, or name why they
  differ.
- **Type and colour come from tokens only.** Decline text
  is set from the declared token at or above the 12px
  floor, selected geometry comes from spacing tokens, and
  literal sizes are retired. Declined, partially declined,
  undetermined, exceeded, expired, and exited states are
  never carried by accent colour, badge, dot, ring, greyed
  row, or glyph alone; the state reads in words.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree
  in FA/RTL and EN/LTR; technical subject names and values
  stay one token isolated in `<bdi>` under Q4, decline
  words stay with them, decline order reads offer to
  decision to effect in both directions, and no mirroring
  reverses declined and accepted, actor and offerer,
  upstream and downstream, Iran and foreign, or scope and
  elapsed presentation time. Fixed agent order under D4 is
  never re-sorted by decline.
- **Decline keeps its identity and actions.** Each surface
  names its actor and thing declined in words; decline,
  fate, and result are stated beside them and never by
  colour or glyph alone, and any action inside or beside
  the decline result is a real control keeping the 32px
  fine-pointer and 44px touch floors. No criteria, reason,
  or result is reachable only by hover, `title`, or a toast
  that has already vanished.
- **Size and decline are declared.** The decline result
  wraps with its surface without clipping actor, requester
  or offerer, subject, thing declined, scope, evidence,
  consequence, or actions at 1440/1024/768/375 and 200%
  zoom, never pushes the page into horizontal scroll, and
  a truncating history is a named variant with a
  keyboard-reachable path to the full decline list, never
  an omitted row alone. In forced-colors, actor and
  thing-declined identity and state survive in system
  colours and words; under reduced-motion, state changes
  still without moving content or implying a decision that
  did not happen.

## 4. Proposal gate

Every decline change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
state word, a Cancel label, or direct labelling cannot
carry the meaning as well; the actor, requester or
offerer, subject, thing declined, scope, limits, reason
rule, effect, alternative, re-presentation rule,
notification, decline proof, owner, acknowledgement,
residual obligation, withdrawal, exit, verification
anchor, and consequence semantics as published by
Backend, including what happens on silence, refusal,
failure, compromise, loss, expiry, replacement, partial
or conditional decline, and escalation and when the
decline takes effect; the variant and its control pattern
and declined/partially-declined/not-declined standard;
the surfaces and sections affected; the actor, subject,
thing declined, scope, and call-site denominator counted
on merged `dev` before the change, script-injected markup
included; decline wording in FA and EN; truncation, wrap,
and scroll behaviour; direction behaviour in FA/RTL and
EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the
exact merge commit to revert. A record missing any field
is returned, not accepted. Repurposing decline to fake a
decision, hide a still-open offer, widen the decline
silently, shrink the residual obligation silently, or
carry state is forbidden. No data, threshold, or effect is
invented here; a still-open claim stays unbuilt. An
assessment without a manager verdict changes nothing and
receives no credit; a pending pull request never moves a
tally.

## 5. Decline verification, every change

Decline is per surface, never per subject in isolation,
in FA and EN, light and dark.

- Every decline answer actually takes effect with its
  declared variant and semantics: the declared actor,
  requester or offerer, subject, thing declined, scope,
  limits, reason rule, effect, alternative,
  re-presentation rule, notification, decline proof,
  owner, acknowledgement, residual obligation, and
  verification are present at that call site, verified in
  the rendered layout, not assumed from the control name.
- The result is announced with its actor, subject, thing
  declined, and scope; declined, partially declined, and
  not declined read in words, and empty, loading, and
  failed states are named, never an undecided thing dressed
  as declined or a closed surface dressed as a decision, a
  bare dash, a hidden hint, or a silently swallowed read.
- A destructive act on the decline is provably stated
  before commit with focus on Cancel, including the
  downstream residual obligation, and a still-open thing
  provably names its standing beside the control.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together,
  decline order stays offer to decision to effect, and no
  declined/accepted, actor/offerer, or scope/elapsed pair
  is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no actor, requester
  or offerer, subject, thing declined, scope, evidence,
  consequence, or action is hidden, clipped, or pushed into
  page horizontal scroll, and actions keep the 32/44 floors.
- Actor, subject, thing declined, and scope read from words
  beside the decline; removing colour and badge styling
  loses no information.
- Focus survives update and re-render; decline controls are
  reachable by keyboard with effect announced, Escape and
  close do not silently decline, a destructive edit confirms
  with focus on Cancel, and the decline change never strands
  focus or removes its value.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion, decline
  transitions still without moving content.

A surface that cannot be verified is recorded as
unverified with its owner and next step, never rounded up
to a pass. Green CI alone is never decline acceptance, and
code reading alone never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, control pattern, and state standard before
   the verdict, not after.
3. **Implement** — Frontend #1 changes the shared decline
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
  Decline state and empty text follow the same standard; no
  decline word is baked into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is
  only for confirmation or a limited form. Frontend #1 owns
  both the drawer shell and the agent-detail connection;
  UI/UX owns text and acceptance; QA verifies; Frontend #2
  owns drawer connection only in its own sections. The
  decline surface inside that drawer follows this process,
  and closing the drawer returns focus to the invoking
  action. This is a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No decline change waives either gate; a
  destructive decline action still confirms with focus on
  Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no decline surface labels
  a thing declined or not declined from an invented scope or
  re-presentation comparison, and no bulk-decline pattern is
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
into one decline score. The decline change names the single
denominator it moves; moving a tally requires merged
evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 actor and thing-declined identity in words, C4
actor, requester or offerer, subject, thing declined,
scope, reason rule, effect, alternative, re-presentation
rule, notification, proof, acknowledgement, residual
obligation, and named states stated, C5 direction and
values honest in FA/RTL and EN/LTR, C6 keyboard, touch,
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
Ownership is the only pass; family and semantics, actor
and thing-declined identity, actor, requester or offerer,
subject, thing declined, scope, reason rule, effect,
alternative, re-presentation rule, notification, proof,
acknowledgement and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because
confirmation booleans, onboarding Not Now and Dismiss,
toast dismissal, system refusals, and validation
rejections read in words while actor, requester or
offerer, subject, thing declined, scope, reason rule,
effect, alternative, re-presentation rule, notification,
proof, owner, acknowledgement, and residual obligation
never appear together, with unknown, loading, and failed
collapsed into absences and no forced-colors layer, while
both P0 gates and screenshot evidence fail in every
section. Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| DCL1 | Manager verdict adopting this decline process | Manager, UI/UX |
| DCL2 | One decline family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| DCL3 | Actor, requester or offerer, subject, thing declined, scope, limits, reason rule, effect, alternative, re-presentation rule, notification, proof, owner, acknowledgement, residual obligation, withdrawal, exit, verification, and consequence declared for every variant, FA and EN | Frontend #1, Backend |
| DCL4 | Actor, subject, thing declined, and scope in words beside the subject, never a silent decline or vanished toast | Frontend #1, QA |
| DCL5 | Unknown, loading, and failed decline states named, decision recorded or not | Frontend #2, Backend |
| DCL6 | Direction parity visual/DOM/tab/assistive, offer-to-decision-to-effect order both directions | Frontend #2, UI/UX |
| DCL7 | One control pattern per variant, consequence and exit before commit, focus survival | Frontend #1, QA |
| DCL8 | Decline state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| DCL9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| DCL10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next confirmation,
onboarding, toast, recommendation, invitation, optional
action, system-refusal, or validation-rejection change so
variant, actor, requester or offerer, subject, thing
declined, scope, reason rule, effect, alternative,
re-presentation rule, notification, proof, owner,
acknowledgement, and residual obligation apply from the
start. It takes its exact place after a fresh manager
verdict; the design-docs index update remains last, after
a recount.
