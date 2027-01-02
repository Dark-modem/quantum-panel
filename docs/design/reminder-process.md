# Reminder process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (reminder presentation, naming, variants,
subject and trigger-point identity, acknowledgement, keyboard and touch
behaviour, and visual acceptance). Scope: the six sections `dashboard`,
`agents`, `topologies`, `tunnels`, `cores`, and `benchmark`. This
document governs every reminder relied on by an operator — a named actor
re-presenting a named subject, obligation, alert, or prompt to a named
recipient at a named trigger point or condition, and the proof that it
was reminded rather than merely notified, snoozed, deferred, declined,
dismissed, expired, scheduled as new work, or silently dropped: the
sender or rule, the recipient, the subject and exact thing reminded
about, the scope and limits, the reason rule, the trigger point or
condition, the cadence and maximum reminders, the channel or surface,
the effect and what remains open, any act-now, snooze, or defer path,
the proof and acknowledgement, the residual obligation, and what
happens when a reminder is partial, conditional, repeated, missed,
superseded, or never established. It is distinct from
decline, rejection, refusal, cancellation, dismissal, opt-out,
withdrawal, consent, permission, acknowledgement, notification,
escalation, de-escalation, remedy, recovery, expiry, scheduling, and
deletion: decline is an actor deliberately not accepting a named thing,
rejection is a judge finding a submitted thing unfit, refusal is an
authority not permitting a named act, cancellation stops work already
accepted or in progress, dismissal removes a surface, scheduling
creates or moves planned work to a named time, pending names work not
yet decided or completed without a reminder trigger, snooze silences a
reminder until a re-alert point, deferral postpones a decision to a
return point, and notification merely delivers a message, and consent
grants permission, while reminder governs re-presenting a subject to a recipient
while the underlying condition and obligation remain unchanged — its exact sender or rule, recipient, subject, thing reminded about, scope, reason
rule, trigger point or condition, cadence, limit, channel, effect, act-now/snooze/defer
path, notification, quantifier (this one, each, both, all, or none),
proof, owner, acknowledgement, residual obligation, exit, and what it
does not cover. Pressing Not Now with no named trigger point is never by
itself a governed reminder, closing a dialog or pressing Cancel is
decline, cancellation, or dismissal rather than reminder, a toast
timing out is expiry rather than reminder, a scheduled restart or backup
is scheduling rather than setting a reminder, a Waiting or pending
label is never by itself reminder, silence is never reminder, and a
disabled or absent control is never by itself reminder. A recipient can
be reminded about one subject and act on another, be reminded for one subject and not its
downstream consumers, and be reminded about an optional prompt while an existing
obligation remains fully in force; absence of a reminder statement is
never proof that the thing was accepted, declined, resolved, scheduled,
or still open unless the actor, subject, scope, trigger point, and
denominator is named. Two reminder claims derived from one click, poll,
or push are never independent claims. A private key, token, recovery
code, or secret beside the reminder result is never reminder text and is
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
| Reminder presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared reminder treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Sender or rule, recipient, subject, thing reminded about, scope, limits, reason rule, trigger point or condition, cadence and maximum reminders, channel or surface, effect, act-now/snooze/defer path, notification, proof, owner, acknowledgement, residual obligation, exit, verification, and consequence semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does not own a
fix. UI/UX does not implement panel code unless a manager task
explicitly expands scope. Backend publishes the actor, subject, reminder
reminded, scope, limits, reason rule, trigger point or condition, cadence and maximum
reminders, channel or surface, effect, act-now/snooze/defer path, notification, proof,
owner, acknowledgement, residual obligation, exit, and verification;
UI/UX states how that reminder is presented, named, and reached. Neither
may invent the other's half: the reminder surface never states reminded,
partially reminded, due, overdue, or not reminded that Backend did not
publish, and no reminder is derived from a failed fetch, a timeout, a
disabled control, a raw error string, or a guess that silence means
reminded until later. Credential and server-token reminder semantics
stay with DevOps; Backend publishes the operator-facing reminder fact.

## 2. Reminder on merged `dev` today

No reminder component ships, and re-presenting a subject to a recipient is rebuilt per
surface under competing words. Across the twenty-one panel script,
markup, and style files checked on merged `dev`, `snooze` and `remind` zero, `defer` once
(as `deferred: 'Waiting'`),
`not now` twice, `later` six times, `schedule` 39 times, `dismiss` 12,
`declin` zero, `cancel` 117, and `forced-colors` zero. Whether a
re-presented thing fires at a named point, fires only on a condition,
never fires, or was in fact declined, dismissed, completed, or
scheduled as new work is carried by adjacency and local labels, and no
surface names the sender or rule, recipient, subject, thing reminded about, scope, reason rule,
trigger point, limit, effect, channel, act-now/snooze/defer path, proof,
owner, residual obligation, and what the reminder does not cover beside
the control it stands over.
Onboarding Not Now is the clearest would-be reminder label and still has no
trigger point or recipient. The onboarding card offers Open Setup, Not Now, and
Dismiss (`app.js:1087-1091`), yet Not Now and the close control both
write the same `quantum_onb_done` flag through `onbHide`
(`app.js:9376-9377`), and a stored flag hides the card on later loads
(`app.js:9370-9372`). Reminder, dismissal, and completion therefore
share one boolean, and no surface names when setup fires, whether it
remains owed, who is reminded, or how the operator brings it forward,
so reminded-again, dismissed, and done share one absence.
Autopilot deferred is a second grammar, a postponement word flattened to
Waiting. The decision map renders `deferred` as `Waiting` beside
`hold: 'Holding'` (`app.js:5772`), yet no surface names who would be reminded about
what, the trigger point or condition, the limit, or what remains owed,
so a future reminder, a system hold, and ordinary pending work
share one label and the operator cannot tell whether anything will
fire or merely has not happened yet.
Scheduling is a third grammar, planned work wearing reminder clothing.
The tunnel auto-restart card names an interval and a next restart or
`Not scheduled` (`index.html:2854-2878`, `app.js:7722-7751`), and the
backup card names off, interval, or daily modes with a saved schedule
(`index.html:2893-2925`, `app.js:7754-7762`). These are honest planned-
work signals, but they schedule a restart or backup rather than remind a
recipient, and no surface names a reminded subject, a reason rule, a
reminder owner, or a residual obligation if the trigger point is missed,
so scheduled, reminded, and disabled share one time-shaped absence.
Dialog close and toast expiry form a fourth grammar, disappearance with
no fire. The enterprise confirm modal resolves one boolean for the
negative button, the close control, a backdrop click, and cleanup
(`app.js:249-270`), with initial focus on the danger button
(`app.js:260`), while a toast is removed by its Dismiss button, its life
timer, or queue pressure (`app.js:52-61`). Yet no surface names whether
closing sets a reminder for the underlying proposal at a named point or declines
it, whether a vanished toast will be re-presented, or what remains open, so reminded,
declined, dismissed, and expired share one `false` or one empty space.
`title=` appears 117 times across the checked files with no declared
rule for which reminder explanation a surface uses.

## 3. The reminder contract

- **Reminder must earn its place.** The reminder surface is presented
  only when it names a real, Backend-published actor, subject, thing
  reminded, scope, limits, reason rule, trigger point or condition,
  cadence and maximum reminders, channel or surface, effect, act-now/snooze/defer path, notification,
  reminder proof, owner, acknowledgement, residual obligation, exit,
  verifier, verification, and consequence, and a manager verdict records
  why that variant, rather than a state word, an error label, scheduling,
  or direct labelling, carries the meaning. Reminder never creates a
  reminded, partially reminded, due, overdue, accepted, or resolved
  subject Backend did not publish, never substitutes for a heading,
  caption, or empty state, and operational status is never carried by
  the reminder alone. Inventing the reminder dialect per section, and
  calling reminder, decline, dismissal, scheduling, pending, expiry, and
  silence the same reminder without declared semantics, are forbidden.
- **One family, named variants, declared semantics.** Reminder is
  exactly one of: time reminder (fires at a named time); condition
  reminder (fires when a named condition is met); session reminder
  (fires at a named session boundary); prompt reminder (an optional
  prompt fires under its named rule, obligation explicitly unchanged);
  alert reminder (a named alert is re-presented, condition explicitly
  still open); prompt reminder (a named prompt is re-presented, with its
  effect while waiting named); partial reminder (named part reminded,
  remainder decided or still open now); conditional reminder (reminder
  holds only under the named condition); repeated reminder (trigger point
  reached and reminded again under its rule, count named); reminder
  brought forward (actor fires it early, prior reminder still named);
  reminder missed or overdue (trigger point passed without the named
  fire, named in words, never silently extended); declared not
  reminder — decline, rejection, refusal, cancellation, or dismissal (a
  decision or surface removal, not a re-presentation); declared not
  reminder — scheduling (planned work at a named time); or internal
  handling declared as not reminder (pending, hold, timer expiry, queue
  eviction, re-render hiding, failure, timeout, or silence with no actor
  re-presentation). Each variant states its sender or rule, recipient, subject, thing reminded about,
  scope, limits, reason rule, trigger point or condition, maximum
  reminder, effect, channel, act-now/snooze/defer path, notification, proof,
  owner, acknowledgement, residual obligation, exit, and verification in
  the same declaration and is never a second badge, toast, or bare dash
  in reminder clothing.
- **Reminder never shrinks silently.** A reminder about one subject never
  by itself discharges the wider question: every reminder names what was
  re-presented, what remains open now, and who still owes the
  remainder at the trigger point, a partial reminder is named partial in
  words, and a downstream acknowledgement never discharges an upstream
  residual obligation early. A reminder wider than the declared scope, a
  trigger point beyond the published maximum, or a thing reminded about outside
  the published limit is exceeded or still open, named in words, and
  never silently clamped to the matched part or silently extended.
- **Reminded, partially reminded, and not reminded are three facts.**
  Reminded names the same actor temporarily presenting the named thing about the
  named subject inside its scope, limits, and trigger point, including
  every downstream consumer the effect reaches; partially reminded names
  the part re-presented and the part still alerting or still open; and not
  reminded names a thing accepted, declined, rejected, refused,
  cancelled, dismissed, expired, scheduled, pending without an actor
  re-presentation, or never presented. Conditionally reminded, repeatedly
  reminded, brought forward, missed, overdue, superseded, undetermined,
  unreported, replaced, and not applicable are further distinct facts.
  Each is named in words and never collapsed into one badge, toast, dash,
  disabled control, or error signal. A reminded thing is never merely
  hidden, skipped, waiting, resolved, or absent, reminder is never
  inferred from silence, a timeout, or a vanished surface alone, and a
  reminded party is never the owner by adjacency.
- **Actor and trigger point are stated in words, never a silent
  reminder.** Every surface names its actor, the subject, the thing
  reminded, the scope and limits, the reason rule, the trigger point or
  condition, the cadence and maximum reminders, the effect while reminded, the
  reminder, the act-now/snooze/defer path, the notification, the reminder
  proof, the owner, the acknowledgement, the residual obligation, the
  verifier, the reminder time, and what the reminder does not cover
  beside the control, in FA and EN. Latin technical values, times, and
  dates sit in `<bdi>`; counts, durations, and identifiers are never
  mirrored or reordered, and FA Jalali and EN Gregorian dates are never
  interchanged silently. A reminder that cannot name its actor and
  trigger point is not presented as reminder.
- **Re-alert point, limit, and reminder are explicit.** Time, condition,
  and session fire are three different promises and are never
  interchanged: the surface states when or under what condition the
  thing fires, how many times it may be reminded again, what happens
  when the trigger point is missed, who is reminded and when, and how the
  operator brings it forward deliberately. Not Now is reminder only with
  a named trigger point, never permanent dismissal; a stored flag never
  converts reminder into completion; and a reminder is never presented as
  the decision itself.
- **Scheduling, pending, and expiry are not reminder.** A scheduled
  restart or backup, a pending or Waiting label, timer expiry, queue
  eviction, re-render hiding, navigation away, and loss of focus happen
  without an actor temporarily presenting a decision and are named as such, never as
  reminded or acknowledged. An error or action prompt that must be seen
  follows the feedback standard and is not reminded into silence; where
  reminder is allowed, the subject remains reachable by a named path
  before its trigger point.
- **Act-now survives reminder.** Where reminder has any
  consequence beyond temporarily presenting a transient prompt, a act-now or
  decide-now path is named before commit, remains reachable by keyboard
  while reminded, and fires the thing without inventing a decision.
  Focus after acting lands on the invoking control or a named
  successor, never on the document body by accident, and the result,
  including its trigger point, is announced in words.
- **Keyboard, touch, direction, and forced-colors.** Reminder controls
  are reachable and operable by keyboard, Escape behaviour is declared
  per variant and never silently reminders or decides the subject, and
  touch targets keep the 32px floor and 44px preferred size. Visual,
  DOM, tab, and assistive order agree in FA/RTL and EN/LTR, with the
  trigger point beside the thing reminded about in both directions. In
  forced-colors, recipient, subject, and trigger-point identity and state
  survive in system colours and words; under reduced-motion, reminder
  still happens without moving content or implying a decision that did
  not happen.

## 4. Proposal gate

Every reminder change is one record naming: the change class (add, re-
variant, re-word, restyle, remove); why a state word, an error label,
scheduling, or direct labelling cannot carry the meaning as well; the
sender or rule, recipient, subject, thing reminded about, scope, limits, reason rule, trigger point
or condition, cadence and maximum reminders, effect, channel, act-now/snooze/defer path,
notification, proof, owner, acknowledgement, residual obligation, exit,
verification anchor, and consequence semantics as published by Backend,
including what happens on silence, decline, failure, compromise, loss,
expiry, replacement, partial or conditional reminder, a missed fire
point, and escalation and when the reminder takes effect; the variant and
its control pattern and reminded/partially-reminded/not-reminded
standard; the surfaces and sections affected; the actor, subject, fire
point, scope, and call-site denominator counted on merged `dev` before
the change, script-injected markup included; reminder wording in FA and
EN; truncation, wrap, and scroll behaviour; direction behaviour in
FA/RTL and EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the exact merge
commit to revert. A record missing any field is returned, not accepted.
Repurposing reminder to fake a decision, hide a still-open thing, widen
the reminder silently, extend the trigger point silently, shrink the
residual obligation silently, or carry state is forbidden. No data,
threshold, trigger point, or effect is invented here; a still-open claim
stays unbuilt. An assessment without a manager verdict changes nothing
and receives no credit; a pending pull request never moves a tally.

## 5. Reminder verification, every change

Reminder is per subject and trigger point, never per prompt in isolation,
in FA and EN, light and dark.
- Every reminder answer actually takes effect with its declared variant
and semantics: the declared sender or rule, recipient, subject, thing reminded about, scope,
limits, reason rule, trigger point or condition, cadence and maximum reminders,
effect, channel, act-now/snooze/defer path, notification, proof, owner,
acknowledgement, residual obligation, and verification are present at
that call site, verified in the rendered layout, not assumed from the
control name. - The result is announced with its actor, subject, reminder
reminded, and trigger point; reminded, partially reminded, and not
reminded read in words, and empty, loading, and failed states are named,
never an unpresented thing dressed as reminded or an expired toast
dressed as a re-presentation, a bare dash, a hidden hint, or a silently
swallowed read. - A destructive act on the reminder is provably stated
before commit with focus on Cancel, including the downstream residual
obligation, and a still-open thing provably names its standing and
trigger point beside the control. - Visual, DOM, tab, and assistive order
agree in both directions; the value and its words stay together, reminder
order stays subject to recipient to trigger point, and no reminded/open,
recipient/subject, or scope/elapsed pair is silently reversed. - At
1440/1024/768/375 and 200% zoom, no sender or rule, recipient, subject, thing reminded about,
scope, trigger point, evidence, consequence, or action is hidden,
clipped, or pushed into page horizontal scroll, and actions keep the
32/44 floors. - Recipient, subject, and trigger point read from words beside
the reminder; removing colour and badge styling loses no information. -
Focus survives update and re-render; reminder controls are reachable by
keyboard with effect and trigger point announced, Escape and close do not
silently set a reminder or decide the subject, a destructive edit confirms with
focus on Cancel, and the reminder change never strands focus or removes
its value. - In forced-colors, no identity or state signal was secretly
carried by colour or tint; under reduced-motion, reminder transitions
still without moving content.
A surface that cannot be verified is recorded as unverified with its
owner and next step, never rounded up to a pass. Green CI alone is never
reminder acceptance, and code reading alone never passes an effect or
wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the denominator counted on merged `dev`, script literals and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the variant, control pattern, and state standard before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared reminder treatment and the pilot surface in one pull request per task branch, titled with name and role; Frontend #2 adopts in its own sections. Variant, semantics, effect, and parity change together, never the surface now and parity later.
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
  of 62 keys are wired today. Reminder state and empty text follow the
  same standard; no reminder word is baked into markup in one language
  only. - **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer shell
  and the agent-detail connection; UI/UX owns text and acceptance; QA
  verifies; Frontend #2 owns drawer connection only in its own sections.
  The reminder surface inside that drawer follows this process, and
  closing the drawer returns focus to the invoking action. This is a
  decision, not an implementation claim. - **P0 gates.** `entConfirm`
  initial focus on the danger button (`app.js:260`) and the shadowed
  `setBtnLoading` (`app.js:117` versus `1542`) with dead `aria-busy`
  block acceptance in every section until closed with merged evidence.
  No reminder change waives either gate; a destructive reminder action
  still confirms with focus on Cancel, and a busy action still announces
  busy. - D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale threshold or trigger point is invented; D3/D12/Q1
  require Backend/QA evidence, so no reminder surface labels a thing
  reminded, due, or overdue from an invented trigger-point comparison,
  and no bulk-reminder pattern is introduced under D1.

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
reminder score. The reminder change names the single denominator it
moves; moving a tally requires merged evidence re-measured on that
denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2 one
family with named variants and semantics only, C3 recipient and trigger-point
identity in words, C4 sender or rule, recipient, subject, thing reminded about, scope, reason
rule, trigger point or condition, cadence and maximum reminders, effect, channel,
act-now/snooze/defer path, notification, proof, acknowledgement, residual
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
pass; family and semantics, recipient and trigger-point identity, sender or rule, recipient,
subject, thing reminded about, scope, reason rule, trigger point or condition,
cadence and maximum reminders, channel or surface, effect, act-now/snooze/defer path, notification,
proof, owner, acknowledgement and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because onboarding Not Now,
autopilot deferred-as-Waiting, restart and backup scheduling, and dialog
close and toast expiry read in words while sender or rule, recipient, subject, thing
reminded about, scope, reason rule, trigger point, limit, effect, channel,
act-now/snooze/defer path, notification, proof, owner, acknowledgement, and
residual obligation never appear together, with unknown, loading, and
failed collapsed into absences and no forced-colors layer, while both P0
gates and screenshot evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| RMR1 | Manager verdict adopting this reminder process | Manager, UI/UX |
| RMR2 | One reminder family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| RMR3 | Sender or rule, recipient, subject, thing reminded about, scope, limits, reason rule, trigger point or condition, cadence and maximum reminders, channel or surface, effect, act-now/snooze/defer path, notification, proof, owner, acknowledgement, residual obligation, exit, verification, and consequence declared for every variant, FA and EN | Frontend #1, Backend |
| RMR4 | Recipient, subject, and trigger point in words beside the subject, never a silent reminder or collapsed Not Now label | Frontend #1, QA |
| RMR5 | Unknown, loading, and failed reminder states named, decision recorded or not | Frontend #2, Backend |
| RMR6 | Direction parity visual/DOM/tab/assistive, subject-to-recipient-to-trigger-point order both directions | Frontend #2, UI/UX |
| RMR7 | One control pattern per variant, consequence and exit before commit, focus survival | Frontend #1, QA |
| RMR8 | Reminder state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| RMR9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| RMR10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be decided
before the next onboarding, alert, reminder, autopilot decision, scheduling, dialog,
drawer, toast, banner, hint, or feedback change so variant, sender or rule, recipient,
subject, thing reminded about, scope, reason rule, trigger point or condition,
cadence and maximum reminders, channel or surface, effect, act-now/snooze/defer path, notification,
proof, owner, acknowledgement, and residual obligation apply from the
start. It takes its exact place after a fresh manager verdict; the
design-docs index update remains last, after a recount.
