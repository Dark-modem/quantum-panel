# Snooze process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (snooze presentation, naming, variants,
subject and re-alert-point identity, acknowledgement, keyboard and touch
behaviour, and visual acceptance). Scope: the six sections `dashboard`,
`agents`, `topologies`, `tunnels`, `cores`, and `benchmark`. This
document governs every snooze relied on by an operator — a named actor
temporarily silencing a named reminder, alert, or prompt about a named
subject until a named re-alert point, and the proof that it was snoozed
rather than declined, rejected, refused, cancelled, dismissed, expired,
scheduled as new work, merely pending, or silently dropped: the actor,
the subject and exact reminder snoozed, the scope and limits, the reason
rule, the re-alert point or condition, the maximum snooze or expiry of
the snooze itself, the effect while snoozed and what remains open,
who is reminded or notified and when, any bring-forward or undo path,
the proof and acknowledgement, the residual obligation, and what
happens when snooze is partial, conditional, repeated, brought
forward, superseded, missed, or never established. It is distinct from
decline, rejection, refusal, cancellation, dismissal, opt-out,
withdrawal, consent, permission, acknowledgement, notification,
escalation, de-escalation, remedy, recovery, expiry, scheduling, and
deletion: decline is an actor deliberately not accepting a named thing,
rejection is a judge finding a submitted thing unfit, refusal is an
authority not permitting a named act, cancellation stops work already
accepted or in progress, dismissal removes a surface, scheduling
creates or moves planned work to a named time, pending names work not
yet decided or completed without an actor temporarily silencing it, and consent
grants permission, while snooze governs temporarily silencing a reminder or
prompt while the underlying condition and obligation remain unchanged — its exact actor, subject, reminder snoozed, scope, reason
rule, re-alert point or condition, limit, effect, reminder, bring-forward
path, notification, quantifier (this one, each, both, all, or none),
proof, owner, acknowledgement, residual obligation, exit, and what it
does not cover. Pressing Not Now with no named re-alert point is never by
itself a governed snooze, closing a dialog or pressing Cancel is
decline, cancellation, or dismissal rather than snooze, a toast
timing out is expiry rather than snooze, a scheduled restart or backup
is scheduling rather than snoozing a reminder, a Waiting or pending
label is never by itself snooze, silence is never snooze, and a
disabled or absent control is never by itself snooze. An actor can
snooze one reminder and act on another, snooze for one subject and not its
downstream consumers, and snooze an optional prompt while an existing
obligation remains fully in force; absence of a snooze statement is
never proof that the thing was accepted, declined, resolved, scheduled,
or still open unless the actor, subject, scope, re-alert point, and
denominator is named. Two snooze claims derived from one click, poll,
or push are never independent claims. A private key, token, recovery
code, or secret beside the snooze result is never snooze text and is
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
| Snooze presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared snooze treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Actor, subject, reminder snoozed, scope, limits, reason rule, re-alert point or condition, maximum snooze, effect, reminder, bring-forward path, notification, proof, owner, acknowledgement, residual obligation, exit, verification, and consequence semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does not own a
fix. UI/UX does not implement panel code unless a manager task
explicitly expands scope. Backend publishes the actor, subject, reminder
snoozed, scope, limits, reason rule, re-alert point or condition, maximum
snooze, effect, reminder, bring-forward path, notification, proof,
owner, acknowledgement, residual obligation, exit, and verification;
UI/UX states how that snooze is presented, named, and reached. Neither
may invent the other's half: the snooze surface never states snoozed,
partially snoozed, due, overdue, or not snoozed that Backend did not
publish, and no snooze is derived from a failed fetch, a timeout, a
disabled control, a raw error string, or a guess that silence means
snoozed until later. Credential and server-token snooze semantics
stay with DevOps; Backend publishes the operator-facing snooze fact.

## 2. Snooze on merged `dev` today

No snooze component ships, and temporarily silencing a reminder is rebuilt per
surface under competing words. Across the twenty-one panel script,
markup, and style files checked on merged `dev`, `snooze` and `remind` zero, `defer` once
(as `deferred: 'Waiting'`),
`not now` twice, `later` six times, `schedule` 39 times, `dismiss` 12,
`declin` zero, `cancel` 117, and `forced-colors` zero. Whether a
temporarily silenced thing re-alerts at a named point, re-alerts only on a condition,
never re-alerts, or was in fact declined, dismissed, completed, or
scheduled as new work is carried by adjacency and local labels, and no
surface names the actor, subject, reminder snoozed, scope, reason rule,
re-alert point, limit, effect, reminder, bring-forward path, proof,
owner, residual obligation, and what the snooze does not cover beside
the control it stands over.
Onboarding Not Now is the clearest snooze label and still has no
re-alert point. The onboarding card offers Open Setup, Not Now, and
Dismiss (`app.js:1087-1091`), yet Not Now and the close control both
write the same `quantum_onb_done` flag through `onbHide`
(`app.js:9376-9377`), and a stored flag hides the card on later loads
(`app.js:9370-9372`). Snooze, dismissal, and completion therefore
share one boolean, and no surface names when setup re-alerts, whether it
remains owed, who is reminded, or how the operator brings it forward,
so snoozed, dismissed, and done share one absence.
Autopilot deferred is a second grammar, a postponement word flattened to
Waiting. The decision map renders `deferred` as `Waiting` beside
`hold: 'Holding'` (`app.js:5772`), yet no surface names who silenced
what, the re-alert point or condition, the limit, or what remains owed,
so an actor's temporary silencing, a system hold, and ordinary pending work
share one label and the operator cannot tell whether anything will
re-alert or merely has not happened yet.
Scheduling is a third grammar, planned work wearing snooze clothing.
The tunnel auto-restart card names an interval and a next restart or
`Not scheduled` (`index.html:2854-2878`, `app.js:7722-7751`), and the
backup card names off, interval, or daily modes with a saved schedule
(`index.html:2893-2925`, `app.js:7754-7762`). These are honest planned-
work signals, but they schedule a restart or backup rather than snooze a
reminder, and no surface names a snoozed subject, a reason rule, a
reminder owner, or a residual obligation if the re-alert point is missed,
so scheduled, snoozed, and disabled share one time-shaped absence.
Dialog close and toast expiry form a fourth grammar, disappearance with
no re-alert. The enterprise confirm modal resolves one boolean for the
negative button, the close control, a backdrop click, and cleanup
(`app.js:249-270`), with initial focus on the danger button
(`app.js:260`), while a toast is removed by its Dismiss button, its life
timer, or queue pressure (`app.js:52-61`). Yet no surface names whether
closing temporarily silenced the underlying proposal to a named point or declined
it, whether a vanished toast re-alerts, or what remains open, so snoozed,
declined, dismissed, and expired share one `false` or one empty space.
`title=` appears 117 times across the checked files with no declared
rule for which snooze explanation a surface uses.

## 3. The snooze contract

- **Snooze must earn its place.** The snooze surface is presented
  only when it names a real, Backend-published actor, subject, thing
  snoozed, scope, limits, reason rule, re-alert point or condition,
  maximum snooze, effect, reminder, bring-forward path, notification,
  snooze proof, owner, acknowledgement, residual obligation, exit,
  verifier, verification, and consequence, and a manager verdict records
  why that variant, rather than a state word, an error label, scheduling,
  or direct labelling, carries the meaning. Snooze never creates a
  snoozed, partially snoozed, due, overdue, accepted, or resolved
  subject Backend did not publish, never substitutes for a heading,
  caption, or empty state, and operational status is never carried by
  the snooze alone. Inventing the snooze dialect per section, and
  calling snooze, decline, dismissal, scheduling, pending, expiry, and
  silence the same snooze without declared semantics, are forbidden.
- **One family, named variants, declared semantics.** Snooze is
  exactly one of: time snooze (re-alerts at a named time); condition
  snooze (re-alerts when a named condition is met); session snooze
  (re-alerts at a named session boundary); prompt snooze (an optional
  prompt re-alerts under its named rule, obligation explicitly unchanged);
  alert snooze (a named alert is temporarily silenced, condition explicitly
  still open); prompt snooze (a named prompt is temporarily silenced, with its
  effect while waiting named); partial snooze (named part snoozed,
  remainder decided or still open now); conditional snooze (snooze
  holds only under the named condition); repeated snooze (re-alert point
  reached and snoozed again under its rule, count named); snooze
  brought forward (actor re-alerts it early, prior snooze still named);
  snooze missed or overdue (re-alert point passed without the named
  re-alert, named in words, never silently extended); declared not
  snooze — decline, rejection, refusal, cancellation, or dismissal (a
  decision or surface removal, not a temporary silencing); declared not
  snooze — scheduling (planned work at a named time); or internal
  handling declared as not snooze (pending, hold, timer expiry, queue
  eviction, re-render hiding, failure, timeout, or silence with no actor
  temporary silencing). Each variant states its actor, subject, reminder snoozed,
  scope, limits, reason rule, re-alert point or condition, maximum
  snooze, effect, reminder, bring-forward path, notification, proof,
  owner, acknowledgement, residual obligation, exit, and verification in
  the same declaration and is never a second badge, toast, or bare dash
  in snooze clothing.
- **Snooze never shrinks silently.** A snooze of one reminder never
  by itself discharges the wider question: every snooze names what was
  temporarily silenced, what remains open now, and who still owes the
  remainder at the re-alert point, a partial snooze is named partial in
  words, and a downstream acknowledgement never discharges an upstream
  residual obligation early. A snooze wider than the declared scope, a
  re-alert point beyond the published maximum, or a reminder snoozed outside
  the published limit is exceeded or still open, named in words, and
  never silently clamped to the matched part or silently extended.
- **Snoozed, partially snoozed, and not snoozed are three facts.**
  Snoozed names the same actor temporarily silencing the named thing about the
  named subject inside its scope, limits, and re-alert point, including
  every downstream consumer the effect reaches; partially snoozed names
  the part temporarily silenced and the part still alerting or still open; and not
  snoozed names a thing accepted, declined, rejected, refused,
  cancelled, dismissed, expired, scheduled, pending without an actor
  temporary silencing, or never presented. Conditionally snoozed, repeatedly
  snoozed, brought forward, missed, overdue, superseded, undetermined,
  unreported, replaced, and not applicable are further distinct facts.
  Each is named in words and never collapsed into one badge, toast, dash,
  disabled control, or error signal. A snoozed thing is never merely
  hidden, skipped, waiting, resolved, or absent, snooze is never
  inferred from silence, a timeout, or a vanished surface alone, and a
  reminded party is never the owner by adjacency.
- **Actor and re-alert point are stated in words, never a silent
  snooze.** Every surface names its actor, the subject, the thing
  snoozed, the scope and limits, the reason rule, the re-alert point or
  condition, the maximum snooze, the effect while snoozed, the
  reminder, the bring-forward path, the notification, the snooze
  proof, the owner, the acknowledgement, the residual obligation, the
  verifier, the snooze time, and what the snooze does not cover
  beside the control, in FA and EN. Latin technical values, times, and
  dates sit in `<bdi>`; counts, durations, and identifiers are never
  mirrored or reordered, and FA Jalali and EN Gregorian dates are never
  interchanged silently. A snooze that cannot name its actor and
  re-alert point is not presented as snooze.
- **Re-alert point, limit, and reminder are explicit.** Time, condition,
  and session re-alert are three different promises and are never
  interchanged: the surface states when or under what condition the
  thing re-alerts, how many times it may be snoozed again, what happens
  when the re-alert point is missed, who is reminded and when, and how the
  operator brings it forward deliberately. Not Now is snooze only with
  a named re-alert point, never permanent dismissal; a stored flag never
  converts snooze into completion; and a reminder is never presented as
  the decision itself.
- **Scheduling, pending, and expiry are not snooze.** A scheduled
  restart or backup, a pending or Waiting label, timer expiry, queue
  eviction, re-render hiding, navigation away, and loss of focus happen
  without an actor temporarily silencing a decision and are named as such, never as
  snoozed or acknowledged. An error or action prompt that must be seen
  follows the feedback standard and is not snoozed into silence; where
  snooze is allowed, the subject remains reachable by a named path
  before its re-alert point.
- **Bring-forward survives snooze.** Where snooze has any
  consequence beyond temporarily silencing a transient prompt, a bring-forward or
  decide-now path is named before commit, remains reachable by keyboard
  while snoozed, and re-alerts the thing without inventing a decision.
  Focus after snoozing lands on the invoking control or a named
  successor, never on the document body by accident, and the result,
  including its re-alert point, is announced in words.
- **Keyboard, touch, direction, and forced-colors.** Snooze controls
  are reachable and operable by keyboard, Escape behaviour is declared
  per variant and never silently snoozes or decides the subject, and
  touch targets keep the 32px floor and 44px preferred size. Visual,
  DOM, tab, and assistive order agree in FA/RTL and EN/LTR, with the
  re-alert point beside the reminder snoozed in both directions. In
  forced-colors, actor, subject, and re-alert-point identity and state
  survive in system colours and words; under reduced-motion, snooze
  still happens without moving content or implying a decision that did
  not happen.

## 4. Proposal gate

Every snooze change is one record naming: the change class (add, re-
variant, re-word, restyle, remove); why a state word, an error label,
scheduling, or direct labelling cannot carry the meaning as well; the
actor, subject, reminder snoozed, scope, limits, reason rule, re-alert point
or condition, maximum snooze, effect, reminder, bring-forward path,
notification, proof, owner, acknowledgement, residual obligation, exit,
verification anchor, and consequence semantics as published by Backend,
including what happens on silence, decline, failure, compromise, loss,
expiry, replacement, partial or conditional snooze, a missed re-alert
point, and escalation and when the snooze takes effect; the variant and
its control pattern and snoozed/partially-snoozed/not-snoozed
standard; the surfaces and sections affected; the actor, subject, re-alert
point, scope, and call-site denominator counted on merged `dev` before
the change, script-injected markup included; snooze wording in FA and
EN; truncation, wrap, and scroll behaviour; direction behaviour in
FA/RTL and EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the exact merge
commit to revert. A record missing any field is re-alerted, not accepted.
Repurposing snooze to fake a decision, hide a still-open thing, widen
the snooze silently, extend the re-alert point silently, shrink the
residual obligation silently, or carry state is forbidden. No data,
threshold, re-alert point, or effect is invented here; a still-open claim
stays unbuilt. An assessment without a manager verdict changes nothing
and receives no credit; a pending pull request never moves a tally.

## 5. Snooze verification, every change

Snooze is per subject and re-alert point, never per prompt in isolation,
in FA and EN, light and dark.
- Every snooze answer actually takes effect with its declared variant
and semantics: the declared actor, subject, reminder snoozed, scope,
limits, reason rule, re-alert point or condition, maximum snooze,
effect, reminder, bring-forward path, notification, proof, owner,
acknowledgement, residual obligation, and verification are present at
that call site, verified in the rendered layout, not assumed from the
control name. - The result is announced with its actor, subject, reminder
snoozed, and re-alert point; snoozed, partially snoozed, and not
snoozed read in words, and empty, loading, and failed states are named,
never an unpresented thing dressed as snoozed or an expired toast
dressed as a temporary silencing, a bare dash, a hidden hint, or a silently
swallowed read. - A destructive act on the snooze is provably stated
before commit with focus on Cancel, including the downstream residual
obligation, and a still-open thing provably names its standing and
re-alert point beside the control. - Visual, DOM, tab, and assistive order
agree in both directions; the value and its words stay together, snooze
order stays subject to actor to re-alert point, and no snoozed/open,
actor/subject, or scope/elapsed pair is silently reversed. - At
1440/1024/768/375 and 200% zoom, no actor, subject, reminder snoozed,
scope, re-alert point, evidence, consequence, or action is hidden,
clipped, or pushed into page horizontal scroll, and actions keep the
32/44 floors. - Actor, subject, and re-alert point read from words beside
the snooze; removing colour and badge styling loses no information. -
Focus survives update and re-render; snooze controls are reachable by
keyboard with effect and re-alert point announced, Escape and close do not
silently snooze or decide the subject, a destructive edit confirms with
focus on Cancel, and the snooze change never strands focus or removes
its value. - In forced-colors, no identity or state signal was secretly
carried by colour or tint; under reduced-motion, snooze transitions
still without moving content.
A surface that cannot be verified is recorded as unverified with its
owner and next step, never rounded up to a pass. Green CI alone is never
snooze acceptance, and code reading alone never passes an effect or
wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the denominator counted on merged `dev`, script literals and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the variant, control pattern, and state standard before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared snooze treatment and the pilot surface in one pull request per task branch, titled with name and role; Frontend #2 adopts in its own sections. Variant, semantics, effect, and parity change together, never the surface now and parity later.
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
  of 62 keys are wired today. Snooze state and empty text follow the
  same standard; no snooze word is baked into markup in one language
  only. - **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer shell
  and the agent-detail connection; UI/UX owns text and acceptance; QA
  verifies; Frontend #2 owns drawer connection only in its own sections.
  The snooze surface inside that drawer follows this process, and
  closing the drawer re-alerts focus to the invoking action. This is a
  decision, not an implementation claim. - **P0 gates.** `entConfirm`
  initial focus on the danger button (`app.js:260`) and the shadowed
  `setBtnLoading` (`app.js:117` versus `1542`) with dead `aria-busy`
  block acceptance in every section until closed with merged evidence.
  No snooze change waives either gate; a destructive snooze action
  still confirms with focus on Cancel, and a busy action still announces
  busy. - D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale threshold or re-alert point is invented; D3/D12/Q1
  require Backend/QA evidence, so no snooze surface labels a thing
  snoozed, due, or overdue from an invented re-alert-point comparison,
  and no bulk-snooze pattern is introduced under D1.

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
snooze score. The snooze change names the single denominator it
moves; moving a tally requires merged evidence re-measured on that
denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2 one
family with named variants and semantics only, C3 actor and re-alert-point
identity in words, C4 actor, subject, reminder snoozed, scope, reason
rule, re-alert point or condition, maximum snooze, effect, reminder,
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
pass; family and semantics, actor and re-alert-point identity, actor,
subject, reminder snoozed, scope, reason rule, re-alert point or condition,
maximum snooze, effect, reminder, bring-forward path, notification,
proof, owner, acknowledgement and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because onboarding Not Now,
autopilot snoozed-as-Waiting, restart and backup scheduling, and dialog
close and toast expiry read in words while actor, subject, reminder
snoozed, scope, reason rule, re-alert point, limit, effect, reminder,
bring-forward path, notification, proof, owner, acknowledgement, and
residual obligation never appear together, with unknown, loading, and
failed collapsed into absences and no forced-colors layer, while both P0
gates and screenshot evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| SNZ1 | Manager verdict adopting this snooze process | Manager, UI/UX |
| SNZ2 | One snooze family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| SNZ3 | Actor, subject, reminder snoozed, scope, limits, reason rule, re-alert point or condition, maximum snooze, effect, reminder, bring-forward path, notification, proof, owner, acknowledgement, residual obligation, exit, verification, and consequence declared for every variant, FA and EN | Frontend #1, Backend |
| SNZ4 | Actor, subject, and re-alert point in words beside the subject, never a silent snooze or collapsed Not Now label | Frontend #1, QA |
| SNZ5 | Unknown, loading, and failed snooze states named, decision recorded or not | Frontend #2, Backend |
| SNZ6 | Direction parity visual/DOM/tab/assistive, subject-to-actor-to-re-alert-point order both directions | Frontend #2, UI/UX |
| SNZ7 | One control pattern per variant, consequence and exit before commit, focus survival | Frontend #1, QA |
| SNZ8 | Snooze state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| SNZ9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| SNZ10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be decided
before the next onboarding, alert, reminder, autopilot decision, scheduling, dialog,
drawer, toast, banner, hint, or feedback change so variant, actor,
subject, reminder snoozed, scope, reason rule, re-alert point or condition,
maximum snooze, effect, reminder, bring-forward path, notification,
proof, owner, acknowledgement, and residual obligation apply from the
start. It takes its exact place after a fresh manager verdict; the
design-docs index update remains last, after a recount.
