# Deferral process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (deferral presentation, naming, variants,
subject and return-point identity, acknowledgement, keyboard and touch
behaviour, and visual acceptance). Scope: the six sections `dashboard`,
`agents`, `topologies`, `tunnels`, `cores`, and `benchmark`. This
document governs every deferral relied on by an operator — a named actor
postponing a named decision, action, prompt, or obligation about a named
subject to a named later point, and the proof that it was deferred
rather than declined, rejected, refused, cancelled, dismissed, expired,
scheduled as new work, merely pending, or silently dropped: the actor,
the subject and exact thing deferred, the scope and limits, the reason
rule, the return point or condition, the maximum deferral or expiry of
the deferral itself, the effect while deferred and what remains open,
who is reminded or notified and when, any bring-forward or undo path,
the proof and acknowledgement, the residual obligation, and what
happens when deferral is partial, conditional, repeated, brought
forward, superseded, missed, or never established. It is distinct from
decline, rejection, refusal, cancellation, dismissal, opt-out,
withdrawal, consent, permission, acknowledgement, notification,
escalation, de-escalation, remedy, recovery, expiry, scheduling, and
deletion: decline is an actor deliberately not accepting a named thing,
rejection is a judge finding a submitted thing unfit, refusal is an
authority not permitting a named act, cancellation stops work already
accepted or in progress, dismissal removes a surface, scheduling
creates or moves planned work to a named time, pending names work not
yet decided or completed without an actor postponing it, and consent
grants permission, while deferral governs postponing a decision or
obligation — its exact actor, subject, thing deferred, scope, reason
rule, return point or condition, limit, effect, reminder, bring-forward
path, notification, quantifier (this one, each, both, all, or none),
proof, owner, acknowledgement, residual obligation, exit, and what it
does not cover. Pressing Not Now with no named return point is never by
itself a governed deferral, closing a dialog or pressing Cancel is
decline, cancellation, or dismissal rather than deferral, a toast
timing out is expiry rather than deferral, a scheduled restart or backup
is scheduling rather than deferring a decision, a Waiting or pending
label is never by itself deferral, silence is never deferral, and a
disabled or absent control is never by itself deferral. An actor can
defer one decision and decide another, defer for one subject and not its
downstream consumers, and defer an optional prompt while an existing
obligation remains fully in force; absence of a deferral statement is
never proof that the thing was accepted, declined, resolved, scheduled,
or still open unless the actor, subject, scope, return point, and
denominator is named. Two deferral claims derived from one click, poll,
or push are never independent claims. A private key, token, recovery
code, or secret beside the deferral result is never deferral text and is
never re-shown. It changes no surface, implements nothing, waives no
gate, and claims no sign-off. Open pull requests are pending and receive
no credit; only merged `dev` evidence counts.
Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md), [responsive
layout](responsive-layout-standard.md), [navigation shell](navigation-shell-standard.md), [keyboard and focus audit](keyboard-focus-audit.md),
[component inventory](component-inventory.md), [modal and dialog](modal-dialog-standard.md), [open design decisions](open-design-decisions.md),
and [state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Deferral presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared deferral treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Actor, subject, thing deferred, scope, limits, reason rule, return point or condition, maximum deferral, effect, reminder, bring-forward path, notification, proof, owner, acknowledgement, residual obligation, exit, verification, and consequence semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does not own a
fix. UI/UX does not implement panel code unless a manager task
explicitly expands scope. Backend publishes the actor, subject, thing
deferred, scope, limits, reason rule, return point or condition, maximum
deferral, effect, reminder, bring-forward path, notification, proof,
owner, acknowledgement, residual obligation, exit, and verification;
UI/UX states how that deferral is presented, named, and reached. Neither
may invent the other's half: the deferral surface never states deferred,
partially deferred, due, overdue, or not deferred that Backend did not
publish, and no deferral is derived from a failed fetch, a timeout, a
disabled control, a raw error string, or a guess that silence means
deferred until later. Credential and server-token deferral semantics
stay with DevOps; Backend publishes the operator-facing deferral fact.

## 2. Deferral on merged `dev` today

No deferral component ships, and postponing a decision is rebuilt per
surface under competing words. Across the twenty-one panel script,
markup, and style files checked on merged `dev`, `defer` appears once
(as `deferred: 'Waiting'`), `postpone` and `snooze` and `remind` zero,
`not now` twice, `later` six times, `schedule` 39 times, `dismiss` 12,
`declin` zero, `cancel` 117, and `forced-colors` zero. Whether a
postponed thing returns at a named point, returns only on a condition,
never returns, or was in fact declined, dismissed, completed, or
scheduled as new work is carried by adjacency and local labels, and no
surface names the actor, subject, thing deferred, scope, reason rule,
return point, limit, effect, reminder, bring-forward path, proof,
owner, residual obligation, and what the deferral does not cover beside
the control it stands over.
Onboarding Not Now is the clearest deferral label and still has no
return point. The onboarding card offers Open Setup, Not Now, and
Dismiss (`app.js:1087-1091`), yet Not Now and the close control both
write the same `quantum_onb_done` flag through `onbHide`
(`app.js:9376-9377`), and a stored flag hides the card on later loads
(`app.js:9370-9372`). Deferral, dismissal, and completion therefore
share one boolean, and no surface names when setup returns, whether it
remains owed, who is reminded, or how the operator brings it forward,
so deferred, dismissed, and done share one absence.
Autopilot deferred is a second grammar, a decision word flattened to
Waiting. The decision map renders `deferred` as `Waiting` beside
`hold: 'Holding'` (`app.js:5772`), yet no surface names who deferred
what, the return point or condition, the limit, or what remains owed,
so an actor's postponement, a system hold, and ordinary pending work
share one label and the operator cannot tell whether anything will
return or merely has not happened yet.
Scheduling is a third grammar, planned work wearing deferral clothing.
The tunnel auto-restart card names an interval and a next restart or
`Not scheduled` (`index.html:2854-2878`, `app.js:7722-7751`), and the
backup card names off, interval, or daily modes with a saved schedule
(`index.html:2893-2925`, `app.js:7754-7762`). These are honest planned-
work signals, but they schedule a restart or backup rather than defer a
decision, and no surface names a deferred subject, a reason rule, a
reminder owner, or a residual obligation if the return point is missed,
so scheduled, deferred, and disabled share one time-shaped absence.
Dialog close and toast expiry form a fourth grammar, disappearance with
no return. The enterprise confirm modal resolves one boolean for the
negative button, the close control, a backdrop click, and cleanup
(`app.js:249-270`), with initial focus on the danger button
(`app.js:260`), while a toast is removed by its Dismiss button, its life
timer, or queue pressure (`app.js:52-61`). Yet no surface names whether
closing postponed the underlying proposal to a named point or declined
it, whether a vanished toast returns, or what remains open, so deferred,
declined, dismissed, and expired share one `false` or one empty space.
`title=` appears 117 times across the checked files with no declared
rule for which deferral explanation a surface uses.

## 3. The deferral contract

- **Deferral must earn its place.** The deferral surface is presented
  only when it names a real, Backend-published actor, subject, thing
  deferred, scope, limits, reason rule, return point or condition,
  maximum deferral, effect, reminder, bring-forward path, notification,
  deferral proof, owner, acknowledgement, residual obligation, exit,
  verifier, verification, and consequence, and a manager verdict records
  why that variant, rather than a state word, an error label, scheduling,
  or direct labelling, carries the meaning. Deferral never creates a
  deferred, partially deferred, due, overdue, accepted, or resolved
  subject Backend did not publish, never substitutes for a heading,
  caption, or empty state, and operational status is never carried by
  the deferral alone. Inventing the deferral dialect per section, and
  calling deferral, decline, dismissal, scheduling, pending, expiry, and
  silence the same deferral without declared semantics, are forbidden.
- **One family, named variants, declared semantics.** Deferral is
  exactly one of: time deferral (returns at a named time); condition
  deferral (returns when a named condition is met); session deferral
  (returns at a named session boundary); prompt deferral (an optional
  prompt returns under its named rule, obligation explicitly unchanged);
  decision deferral (a named decision is postponed, subject explicitly
  still open); action deferral (a named action is postponed, with its
  effect while waiting named); partial deferral (named part deferred,
  remainder decided or still open now); conditional deferral (deferral
  holds only under the named condition); repeated deferral (return point
  reached and deferred again under its rule, count named); deferral
  brought forward (actor returns it early, prior deferral still named);
  deferral missed or overdue (return point passed without the named
  decision, named in words, never silently extended); declared not
  deferral — decline, rejection, refusal, cancellation, or dismissal (a
  decision or surface removal, not a postponement); declared not
  deferral — scheduling (planned work at a named time); or internal
  handling declared as not deferral (pending, hold, timer expiry, queue
  eviction, re-render hiding, failure, timeout, or silence with no actor
  postponement). Each variant states its actor, subject, thing deferred,
  scope, limits, reason rule, return point or condition, maximum
  deferral, effect, reminder, bring-forward path, notification, proof,
  owner, acknowledgement, residual obligation, exit, and verification in
  the same declaration and is never a second badge, toast, or bare dash
  in deferral clothing.
- **Deferral never shrinks silently.** A deferral of one decision never
  by itself discharges the wider question: every deferral names what was
  postponed, what remains decided or open now, and who still owes the
  remainder at the return point, a partial deferral is named partial in
  words, and a downstream acknowledgement never discharges an upstream
  residual obligation early. A deferral wider than the declared scope, a
  return point beyond the published maximum, or a thing deferred outside
  the published limit is exceeded or still open, named in words, and
  never silently clamped to the matched part or silently extended.
- **Deferred, partially deferred, and not deferred are three facts.**
  Deferred names the same actor postponing the named thing about the
  named subject inside its scope, limits, and return point, including
  every downstream consumer the effect reaches; partially deferred names
  the part postponed and the part decided or still open; and not
  deferred names a thing accepted, declined, rejected, refused,
  cancelled, dismissed, expired, scheduled, pending without an actor
  postponement, or never presented. Conditionally deferred, repeatedly
  deferred, brought forward, missed, overdue, superseded, undetermined,
  unreported, replaced, and not applicable are further distinct facts.
  Each is named in words and never collapsed into one badge, toast, dash,
  disabled control, or error signal. A deferred thing is never merely
  hidden, skipped, waiting, resolved, or absent, deferral is never
  inferred from silence, a timeout, or a vanished surface alone, and a
  reminded party is never the owner by adjacency.
- **Actor and return point are stated in words, never a silent
  deferral.** Every surface names its actor, the subject, the thing
  deferred, the scope and limits, the reason rule, the return point or
  condition, the maximum deferral, the effect while deferred, the
  reminder, the bring-forward path, the notification, the deferral
  proof, the owner, the acknowledgement, the residual obligation, the
  verifier, the deferral time, and what the deferral does not cover
  beside the control, in FA and EN. Latin technical values, times, and
  dates sit in `<bdi>`; counts, durations, and identifiers are never
  mirrored or reordered, and FA Jalali and EN Gregorian dates are never
  interchanged silently. A deferral that cannot name its actor and
  return point is not presented as deferral.
- **Return point, limit, and reminder are explicit.** Time, condition,
  and session return are three different promises and are never
  interchanged: the surface states when or under what condition the
  thing returns, how many times it may be deferred again, what happens
  when the return point is missed, who is reminded and when, and how the
  operator brings it forward deliberately. Not Now is deferral only with
  a named return point, never permanent dismissal; a stored flag never
  converts deferral into completion; and a reminder is never presented as
  the decision itself.
- **Scheduling, pending, and expiry are not deferral.** A scheduled
  restart or backup, a pending or Waiting label, timer expiry, queue
  eviction, re-render hiding, navigation away, and loss of focus happen
  without an actor postponing a decision and are named as such, never as
  deferred or acknowledged. An error or action prompt that must be seen
  follows the feedback standard and is not deferred into silence; where
  deferral is allowed, the subject remains reachable by a named path
  before its return point.
- **Bring-forward survives deferral.** Where deferral has any
  consequence beyond postponing a transient prompt, a bring-forward or
  decide-now path is named before commit, remains reachable by keyboard
  while deferred, and returns the thing without inventing a decision.
  Focus after deferring lands on the invoking control or a named
  successor, never on the document body by accident, and the result,
  including its return point, is announced in words.
- **Keyboard, touch, direction, and forced-colors.** Deferral controls
  are reachable and operable by keyboard, Escape behaviour is declared
  per variant and never silently defers or decides the subject, and
  touch targets keep the 32px floor and 44px preferred size. Visual,
  DOM, tab, and assistive order agree in FA/RTL and EN/LTR, with the
  return point beside the thing deferred in both directions. In
  forced-colors, actor, subject, and return-point identity and state
  survive in system colours and words; under reduced-motion, deferral
  still happens without moving content or implying a decision that did
  not happen.

## 4. Proposal gate

Every deferral change is one record naming: the change class (add, re-
variant, re-word, restyle, remove); why a state word, an error label,
scheduling, or direct labelling cannot carry the meaning as well; the
actor, subject, thing deferred, scope, limits, reason rule, return point
or condition, maximum deferral, effect, reminder, bring-forward path,
notification, proof, owner, acknowledgement, residual obligation, exit,
verification anchor, and consequence semantics as published by Backend,
including what happens on silence, decline, failure, compromise, loss,
expiry, replacement, partial or conditional deferral, a missed return
point, and escalation and when the deferral takes effect; the variant and
its control pattern and deferred/partially-deferred/not-deferred
standard; the surfaces and sections affected; the actor, subject, return
point, scope, and call-site denominator counted on merged `dev` before
the change, script-injected markup included; deferral wording in FA and
EN; truncation, wrap, and scroll behaviour; direction behaviour in
FA/RTL and EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the exact merge
commit to revert. A record missing any field is returned, not accepted.
Repurposing deferral to fake a decision, hide a still-open thing, widen
the deferral silently, extend the return point silently, shrink the
residual obligation silently, or carry state is forbidden. No data,
threshold, return point, or effect is invented here; a still-open claim
stays unbuilt. An assessment without a manager verdict changes nothing
and receives no credit; a pending pull request never moves a tally.

## 5. Deferral verification, every change

Deferral is per subject and return point, never per prompt in isolation,
in FA and EN, light and dark.
- Every deferral answer actually takes effect with its declared variant
and semantics: the declared actor, subject, thing deferred, scope,
limits, reason rule, return point or condition, maximum deferral,
effect, reminder, bring-forward path, notification, proof, owner,
acknowledgement, residual obligation, and verification are present at
that call site, verified in the rendered layout, not assumed from the
control name. - The result is announced with its actor, subject, thing
deferred, and return point; deferred, partially deferred, and not
deferred read in words, and empty, loading, and failed states are named,
never an unpresented thing dressed as deferred or an expired toast
dressed as a postponement, a bare dash, a hidden hint, or a silently
swallowed read. - A destructive act on the deferral is provably stated
before commit with focus on Cancel, including the downstream residual
obligation, and a still-open thing provably names its standing and
return point beside the control. - Visual, DOM, tab, and assistive order
agree in both directions; the value and its words stay together, deferral
order stays subject to actor to return point, and no deferred/open,
actor/subject, or scope/elapsed pair is silently reversed. - At
1440/1024/768/375 and 200% zoom, no actor, subject, thing deferred,
scope, return point, evidence, consequence, or action is hidden,
clipped, or pushed into page horizontal scroll, and actions keep the
32/44 floors. - Actor, subject, and return point read from words beside
the deferral; removing colour and badge styling loses no information. -
Focus survives update and re-render; deferral controls are reachable by
keyboard with effect and return point announced, Escape and close do not
silently defer or decide the subject, a destructive edit confirms with
focus on Cancel, and the deferral change never strands focus or removes
its value. - In forced-colors, no identity or state signal was secretly
carried by colour or tint; under reduced-motion, deferral transitions
still without moving content.
A surface that cannot be verified is recorded as unverified with its
owner and next step, never rounded up to a pass. Green CI alone is never
deferral acceptance, and code reading alone never passes an effect or
wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the denominator counted on merged `dev`, script literals and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the variant, control pattern, and state standard before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared deferral treatment and the pilot surface in one pull request per task branch, titled with name and role; Frontend #2 adopts in its own sections. Variant, semantics, effect, and parity change together, never the surface now and parity later.
4. **Verify** — QA re-checks every named surface by keyboard, in forced-colors, across collapse widths and both directions; the denominator never silently shrinks, and a removed dialect needs scripted proof of no consumption on the merged tree, including dynamically built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard result; the manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are re-measured on the same denominators; screenshots are re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys and exact
  FA/EN text of #77 are the single source for state text. No parallel
  system, synonymous key, or new hardcoded text may be created.
  Implementation wires the same 62 keys, adds `tuNoVitals` with the
  approved #200 text, and removes the 29 dead keys only after proof of
  no consumption, with tests. Frontend #1 and Frontend #2 execute in
  their own sections; UI/UX owns text and acceptance; QA verifies. Zero
  of 62 keys are wired today. Deferral state and empty text follow the
  same standard; no deferral word is baked into markup in one language
  only. - **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer shell
  and the agent-detail connection; UI/UX owns text and acceptance; QA
  verifies; Frontend #2 owns drawer connection only in its own sections.
  The deferral surface inside that drawer follows this process, and
  closing the drawer returns focus to the invoking action. This is a
  decision, not an implementation claim. - **P0 gates.** `entConfirm`
  initial focus on the danger button (`app.js:260`) and the shadowed
  `setBtnLoading` (`app.js:117` versus `1542`) with dead `aria-busy`
  block acceptance in every section until closed with merged evidence.
  No deferral change waives either gate; a destructive deferral action
  still confirms with focus on Cancel, and a busy action still announces
  busy. - D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale threshold or return point is invented; D3/D12/Q1
  require Backend/QA evidence, so no deferral surface labels a thing
  deferred, due, or overdue from an invented return-point comparison,
  and no bulk-deferral pattern is introduced under D1.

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

Unlike denominators are never added, averaged, or turned into one
deferral score. The deferral change names the single denominator it
moves; moving a tally requires merged evidence re-measured on that
denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2 one
family with named variants and semantics only, C3 actor and return-point
identity in words, C4 actor, subject, thing deferred, scope, reason
rule, return point or condition, maximum deferral, effect, reminder,
bring-forward path, notification, proof, acknowledgement, residual
obligation, and named states stated, C5 direction and values honest in
FA/RTL and EN/LTR, C6 keyboard, touch, RTL, and forced-colors, C7 P0
gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is the only
pass; family and semantics, actor and return-point identity, actor,
subject, thing deferred, scope, reason rule, return point or condition,
maximum deferral, effect, reminder, bring-forward path, notification,
proof, owner, acknowledgement and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because onboarding Not Now,
autopilot deferred-as-Waiting, restart and backup scheduling, and dialog
close and toast expiry read in words while actor, subject, thing
deferred, scope, reason rule, return point, limit, effect, reminder,
bring-forward path, notification, proof, owner, acknowledgement, and
residual obligation never appear together, with unknown, loading, and
failed collapsed into absences and no forced-colors layer, while both P0
gates and screenshot evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| DFR1 | Manager verdict adopting this deferral process | Manager, UI/UX |
| DFR2 | One deferral family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| DFR3 | Actor, subject, thing deferred, scope, limits, reason rule, return point or condition, maximum deferral, effect, reminder, bring-forward path, notification, proof, owner, acknowledgement, residual obligation, exit, verification, and consequence declared for every variant, FA and EN | Frontend #1, Backend |
| DFR4 | Actor, subject, and return point in words beside the subject, never a silent deferral or collapsed Not Now label | Frontend #1, QA |
| DFR5 | Unknown, loading, and failed deferral states named, decision recorded or not | Frontend #2, Backend |
| DFR6 | Direction parity visual/DOM/tab/assistive, subject-to-actor-to-return-point order both directions | Frontend #2, UI/UX |
| DFR7 | One control pattern per variant, consequence and exit before commit, focus survival | Frontend #1, QA |
| DFR8 | Deferral state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| DFR9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| DFR10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be decided
before the next onboarding, autopilot decision, scheduling, dialog,
drawer, toast, banner, hint, or feedback change so variant, actor,
subject, thing deferred, scope, reason rule, return point or condition,
maximum deferral, effect, reminder, bring-forward path, notification,
proof, owner, acknowledgement, and residual obligation apply from the
start. It takes its exact place after a fresh manager verdict; the
design-docs index update remains last, after a recount.
