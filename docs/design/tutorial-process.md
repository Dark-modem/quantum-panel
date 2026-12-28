# Tutorial process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (tutorial presentation, naming, variants,
subject and lesson identity, acknowledgement, keyboard and touch
behaviour, and visual acceptance). Scope: the six sections `dashboard`,
`agents`, `topologies`, `tunnels`, `cores`, and `benchmark`. This
document governs every tutorial relied on by a learner — sequenced
teaching from a named tutor or rule that helps a named learner reach
a named learning objective on a named subject, with named lessons,
practice, and checks, and the proof that it was a tutorial rather
than guidance, a hint, suggestion, recommendation, nudge,
onboarding, wizard, help reference, walkthrough, reminder,
notification, mandate, default, scheduling, or silent steering: the
tutor or rule, the learner, the subject and learning objective,
prerequisites, the lessons and their order, the current lesson and
progress, practice and checks, alternatives and exit, any basis and
its uncertainty, the possible benefit, cost, and risk, the scope and
limits, the start point or condition, the relevance window, version,
and expiry, the channel or surface, the effect of completing,
skipping, leaving, or opting out, completion criteria, the proof and
acknowledgement, the residual obligation, and what happens when a
tutorial is partial, conditional, repeated, interrupted, superseded,
or never established. It is
distinct from guidance, hint, suggestion, recommendation, nudge, onboarding,
wizard, help, walkthrough, decline, dismissal, opt-out,
withdrawal, consent, permission, acknowledgement, notification,
reminder, escalation, remedy, recovery, expiry, scheduling, and
deletion: a hint explains one field or state locally, a suggestion
floats one option, a recommendation asserts a preferred option, a
nudge makes an action salient, onboarding introduces first use, a
wizard collects a form in steps, help is reference material, guidance sequences task instruction and a walkthrough tours a surface, a reminder re-presents an
existing obligation, a notification delivers a message, a mandate
removes choice, a default pre-selects it, scheduling creates planned
work, consent grants permission, and expiry ends a surface by time,
while a tutorial sequences teaching, practice, and checks toward a named learning objective
without changing the default, the available alternatives, the price of
leaving it, or the underlying obligation — its exact tutor or rule,
learner, subject, learning objective, prerequisites, lessons, current lesson,
alternatives, basis and uncertainty, benefit, cost, risk, scope,
start point or condition, relevance limit, channel, effect of
completing, skipping, leaving, or opting out, quantifier (this one,
each, both, all, or none), completion criteria, proof, owner,
acknowledgement, residual obligation, exit, and what it does not
cover. A Help, Guide, Tutorial, or hint label with no tutor, learning objective, lessons, practice, checks, and
cost of leaving it is never by itself a governed tutorial, a preselected
option is a default rather than a tutorial, a ranked preferred option is
a recommendation, closing a dialog or pressing Cancel is decline,
cancellation, or dismissal rather than a tutorial, a toast timing out is
expiry, a scheduled restart or backup is scheduling, a Waiting label
is pending, silence is never consent or refusal, and a disabled or
absent control is never by itself a tutorial. A learner can follow a
tutorial for one learning objective and choose another path, receive tutorial on one
subject and not its downstream consumers, and leave an optional tutorial
while an existing obligation remains fully in force; absence of a
tutorial statement is never proof that the learning objective was completed, skipped,
resolved, scheduled, or still open unless the tutor, subject, scope,
start point, and denominator are named. Two tutorial claims
derived from one click, poll, or push are never independent claims. A
private key, token, recovery code, or secret beside the tutorial
result is never tutorial text and is never re-shown. It changes no
surface, implements nothing, waives no gate, and claims no sign-off.
Open pull requests are pending and receive no credit; only merged
`dev` evidence counts.
Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md), [responsive
layout](responsive-layout-standard.md), [navigation shell](navigation-shell-standard.md), [keyboard and focus audit](keyboard-focus-audit.md),
[component inventory](component-inventory.md), [modal and dialog](modal-dialog-standard.md), [open design decisions](open-design-decisions.md),
and [state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Tutorial presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared tutorial treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Tutor or rule, learner, subject, learning objective, prerequisites, lessons and order, current lesson, alternatives, basis and evidence, confidence and uncertainty, benefit, cost, risk, scope, limits, start point or condition, relevance window and expiry, channel or surface, effect, complete/skip/leave/opt-out path, completion criteria, notification, proof, owner, acknowledgement, residual obligation, exit, verification, and consequence semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does not own a
fix. UI/UX does not implement panel code unless a manager task
explicitly expands scope. Backend publishes the tutor or rule, learner,
subject, learning objective, prerequisites, lessons and order, current lesson,
alternatives, basis and evidence, confidence and uncertainty, benefit,
cost, risk, scope, limits, start point or condition, relevance
window and expiry, channel or surface, effect, complete/skip/leave/opt-out
path, completion criteria, notification, proof, owner, acknowledgement,
residual obligation, exit, and verification; UI/UX states how that
tutorial is presented, named, and reached. Neither may invent the
other's half: the tutorial surface never states a benefit, risk,
urgency, social proof, scarcity, lesson, or completion Backend did not
publish, and no tutorial is derived from a failed fetch, a timeout, a
disabled control, a raw error string, or a guess that silence means
consent, refusal, or indifference. Credential and server-token tutorial
semantics stay with DevOps; Backend publishes the learner-facing
tutorial fact.

## 2. Tutorial on merged `dev` today

No tutorial component ships, and sequenced teaching is rebuilt per
surface under competing words. Across the twenty-one panel script,
markup, and style files checked on merged `dev`, `tutorial`, `walkthrough`, and `guidance` appear
zero times, `guide` three, the only `guided` is an Add-agent comment
(`index.html:3635`), `help` 190,
`onboarding` three, `hint` 509, `suggest` 41, `recommend` 37, the only
`nudge` is a chart-comment verb (`app.js:2952`), `remind` and `snooze`
zero, `dismiss` 12, `cancel` 117, and `forced-colors` zero. Whether a
label is a sequenced tutorial, task guidance, a local hint, a floated suggestion, a
ranked recommendation, first-run onboarding, a wizard form, or mere
help reference is carried by adjacency and local labels, and no
surface names the tutor or rule, learner, subject, learning objective,
prerequisites, lessons and order, current lesson, alternatives, basis and
evidence, confidence and uncertainty, benefit, cost, risk, scope,
start point, relevance limit, effect of leaving it, channel,
complete/skip/leave/opt-out path, completion criteria, proof, owner,
residual obligation, and what the tutorial does not cover beside the
control it stands over.
Onboarding is the clearest would-be tutorial grammar and still hides
its learning objective state. The onboarding card offers Open Setup, Not Now, and
Dismiss (`app.js:1087-1091`), yet Not Now and the close control both
write the same `quantum_onb_done` flag (`app.js:9376-9377`), and a
stored flag hides the card on later loads (`app.js:9370-9372`). No
surface names the learning objective, prerequisites, lessons, current lesson, whether
setup remains owed, when tutorial may return, how often, or how the
learner opts out, so taught, ignored, declined, dismissed, and done
share one boolean.
Wizard and guided-step labels form a second grammar, form progress and
teaching fused. Add-agent is described as one guided step that
mints the code and install command (`index.html:3635`), Matrix is
called both default and recommended (`app.js:12742-12743`,
`wizard.js:313`, `wizard.js:327`), and Auto dial and Auto Pool are
labelled recommended (`app.js:874`, `app.js:907`). Yet no surface
names why a lesson follows another, which alternatives remain equally
available, what skipping costs, or what completes the learning objective, so
tutorial, wizard collection, recommendation, and preselection share
one step.
Suggested fix is a third grammar, evidence and action fused. The
ctunnel board promises the best method suggested at the end
(`app.js:707`), diagnosis renders a suggested fix beside an Apply fix
button (`app.js:8491-8495`), and board code distinguishes a suggestion
from passive historical measurements (`app.js:10354-10366`) before
marking one method Recommended by the board (`app.js:10445`). Yet no
surface names the learner, prerequisites, lesson order, the benefit,
cost, and risk of applying, the relevance limit, completion criteria,
or the opt-out, so measured recommendation, optional suggestion,
sequenced tutorial, and required repair share one primary button.
Hint, dialog close, and toast expiry form a fourth grammar,
explanation and disappearance with no declared tutorial. Hints explain
fields and states throughout the panel, the enterprise confirm modal
resolves one boolean for the negative button, close, backdrop, and
cleanup (`app.js:249-270`) with initial focus on the danger button
(`app.js:260`), and a toast is removed by Dismiss, its life timer, or
queue pressure (`app.js:52-61`). Yet no surface names whether a hint
teaches a learning objective or merely explains it, whether closing leaves a tutorial
or only removes its surface, or what remains open, so taught, left,
dismissed, and expired share one `false`, one hint, or one empty
space.
`title=` appears 117 times across the checked files with no declared
rule for which tutorial explanation a surface uses.

## 3. The tutorial contract

- **Tutorial must earn its place.** The tutorial surface is presented
  only when it names a real, Backend-published tutor or rule, learner,
  subject, learning objective, prerequisites, lessons and order, current lesson,
  alternatives, basis and evidence, confidence and uncertainty,
  benefit, cost, risk, scope, limits, start point or condition,
  relevance window and expiry, channel or surface, effect,
  complete/skip/leave/opt-out path, completion criteria, notification,
  tutorial proof, owner, acknowledgement, residual obligation, exit,
  verifier, verification, and consequence, and a manager verdict
  records why that variant, rather than a hint, a state word, an error
  label, a suggestion, a recommendation, a default, scheduling, or
  direct labelling, carries the meaning. Tutorial never creates
  urgency, scarcity, social proof, benefit, risk, consent, a lesson, or
  a completed learning objective Backend did not publish, never changes a default or
  preselects an option, never substitutes for a heading, caption, or
  empty state, and operational status is never carried by tutorial
  alone. Inventing the tutorial dialect per section, and calling
  tutorial, hint, suggestion, recommendation, nudge, onboarding,
  wizard, help, default, mandate, decline, dismissal, scheduling,
  pending, expiry, and silence the same tutorial without declared
  semantics, are forbidden. Dark patterns are forbidden:
  confirm-shaming, false urgency or scarcity, invented social proof,
  hidden or unequal alternatives, preselection, obstruction, nagging
  past the relevance limit, and making leaving costlier than
  completing.
- **One family, named variants, declared semantics.** Tutorial is
  exactly one of: sequenced tutorial (named lessons in order toward a
  named learning objective, alternatives and leaving equally available); contextual
  tutorial (instruction beside the named subject at the relevance
  point, current lesson named); resumable tutorial (interrupted tutorial
  resumed at a named lesson, progress and residual obligation named);
  no-tutorial (nothing is sequenced, named in words rather than
  forcing a path); stale or superseded tutorial (relevance has lapsed
  or newer evidence replaces it, named in words); partial tutorial
  (named part taught, remainder explicitly not taught or still open);
  conditional tutorial (lessons hold only under the named condition);
  repeated tutorial (presented again only inside its relevance window,
  count and maximum named); opted-out tutorial (learner has stopped
  this class, named in words and honoured); declared not tutorial —
  guidance (sequenced instruction to complete a task, not to learn), hint (local explanation), suggestion, recommendation, nudge,
  onboarding, wizard, help reference, walkthrough, ranking,
  default or preselection, mandate or refusal, reminder, notification,
  decline, dismissal, or scheduling; or internal handling declared as
  not tutorial (pending, hold, timer expiry, queue eviction, re-render
  hiding, failure, timeout, or silence with no instruction). Each
  variant states its tutor or rule, learner, subject, learning objective,
  prerequisites, lessons, current lesson, alternatives, basis and
  evidence, confidence and uncertainty, benefit, cost, risk, scope,
  limits, start point or condition, expiry, effect of completing,
  skipping, leaving, or opting out, channel,
  complete/skip/leave/opt-out path, completion criteria, notification,
  proof, owner, acknowledgement, residual obligation, exit, and
  verification in the same declaration and is never a second badge,
  toast, or bare dash in tutorial clothing.
- **Tutorial never shrinks silently.** Tutorial about one learning objective never by
  itself discharges the wider question: every tutorial names what learning objective
  was taught, which lessons and alternatives remain open now, what
  leaving it costs (nothing, unless Backend publishes otherwise), and
  who still owes any residual obligation, partial tutorial is named
  partial in words, and a downstream acknowledgement never discharges
  an upstream residual obligation early. Tutorial wider than the
  declared scope, presented past its expiry, or teaching a lesson outside
  the published limit is exceeded or still open, named in words, and
  never silently clamped, extended, or repeated.
- **Taught, partially taught, and not taught are three facts.** Taught
  names a named tutor or rule transparently sequencing instruction for
  the named learning objective on the named subject inside its scope, limits, and
  start point, with alternatives and leaving still available;
  partially taught names the part taught and the part explicitly not
  taught or still open; and not taught names a hint, suggestion,
  recommendation, nudge, onboarding, wizard, help, mandate, default,
  reminder, notification, decline, dismissal, expiry, scheduling,
  pending, or a thing never presented. Conditionally taught,
  repeatedly taught, interrupted, resumed, left, opted out,
  superseded, undetermined, unreported, replaced, and not applicable
  are further distinct facts. Each is named in words and never
  collapsed into one badge, toast, dash, disabled control, or error
  signal. A taught thing is never merely hidden, preselected,
  required, resolved, or absent, consent or refusal is never inferred
  from silence, a timeout, or a vanished surface alone, and a taught
  learner is never the owner by adjacency.
- **Guide and start point are stated in words, never silent
  tutorial.** Every surface names its tutor or rule, learner, subject,
  learning objective, prerequisites, lessons and order, current lesson,
  alternatives, basis and evidence, confidence and uncertainty,
  benefit, cost, risk, scope and limits, the start point or
  condition, the relevance window and expiry, the effect of completing,
  skipping, leaving, or opting out, the complete/skip/leave/opt-out
  path, completion criteria, the notification, the tutorial proof, the
  owner, the acknowledgement, the residual obligation, the verifier,
  the presentation time, and what the tutorial does not cover beside
  the control, in FA and EN. Latin technical values, times, and dates
  sit in `<bdi>`; counts, durations, and identifiers are never mirrored
  or reordered, and FA Jalali and EN Gregorian dates are never
  interchanged silently. Tutorial that cannot name its tutor or rule,
  learning objective, lessons, alternatives, and cost of leaving it is not presented
  as tutorial.
- **Lessons, relevance, and opt-out are explicit.** Lesson order, evidence,
  condition, and relevance are different promises and are never
  interchanged: the surface states the learning objective, prerequisites, each lesson
  and why it follows, the current lesson, any basis offered and its
  uncertainty, which alternatives remain, what would withdraw the
  tutorial, what completing, skipping, and leaving each cost, how long
  it stays valid, what completes the learning objective, and how the learner
  leaves, defers, or opts out of the class. Leaving tutorial is
  costless unless Backend publishes a real consequence in words; a
  stored flag never converts leaving into completion or consent; and
  tutorial is never presented as the decision itself.
- **Scheduling, pending, and expiry are not tutorial.** A scheduled
  restart or backup, a pending or Waiting label, a preselected
  default, timer expiry, queue eviction, re-render hiding, navigation
  away, and loss of focus happen without transparent instruction and
  are named as such, never as taught or acknowledged. An error or
  action prompt that must be seen follows the feedback standard and is
  not taught into silence; where tutorial is allowed, every
  alternative remains reachable by a named path of equal dignity.
- **Leaving and opting out survive the tutorial.** Follow, skip, leave,
  defer, and opt-out paths are named before commit, remain reachable
  by keyboard, and carry equal dignity; none is hidden, shamed, or
  made costlier than completing. Focus after any choice lands on the
  invoking control or a named successor, never on the document body by
  accident, and the result, including any relevance or opt-out state,
  is announced in words.
- **Keyboard, touch, direction, and forced-colors.** Tutorial controls
  are reachable and operable by keyboard, Escape behaviour is declared
  per variant and never silently follows, skips, or decides the learning objective,
  and touch targets keep the 32px floor and 44px preferred size.
  Visual, DOM, tab, and assistive order agree in FA/RTL and EN/LTR,
  with the start point beside the current lesson in both directions.
  In forced-colors, learner, subject, and lesson identity and state
  survive in system colours and words; under reduced-motion, tutorial
  still happens without moving content or implying a decision that did
  not happen.

## 4. Proposal gate

Every tutorial change is one record naming: the change class (add,
re-variant, re-word, restyle, remove); why a hint, a state word, an
error label, a suggestion, a recommendation, a nudge, a default,
scheduling, or direct labelling cannot carry the meaning as well; the
tutor or rule, learner, subject, learning objective, prerequisites, lessons and
order, current lesson, alternatives, basis and evidence, confidence and
uncertainty, benefit, cost, risk, scope, limits, start point or
condition, relevance window and expiry, effect, channel,
complete/skip/leave/opt-out path, completion criteria, notification,
proof, owner, acknowledgement, residual obligation, exit, verification
anchor, and consequence semantics as published by Backend, including
what happens on silence, leaving, failure, compromise, loss, expiry,
replacement, partial or conditional tutorial, interrupted, left, or
opted-out tutorial, and escalation and when the tutorial takes effect;
the variant and its control pattern and taught/partially-taught/not-taught
standard; the surfaces and sections affected; the tutor or rule,
learner, subject, learning objective, lessons, start point, scope, and call-site
denominator counted on merged `dev` before the change, script-injected
markup included; tutorial wording in FA and EN; truncation, wrap, and
scroll behaviour; direction behaviour in FA/RTL and EN/LTR; the
executing and accepting owners; the single denominator that will move;
and the rollback, which is the exact merge commit to revert. A record
missing any field is returned, not accepted. Repurposing tutorial to
fake a decision, hide a still-open thing, widen the tutorial silently,
exceed the relevance limit, preselect an option, shame or obstruct
leaving it, shrink the residual obligation silently, or carry state is
forbidden. No data, threshold, start point, or effect is invented
here; a still-open claim stays unbuilt. An assessment without a manager
verdict changes nothing and receives no credit; a pending pull request
never moves a tally.

## 5. Tutorial verification, every change

Tutorial is per learning objective and start point, never per prompt in
isolation, in FA and EN, light and dark.
- Every tutorial answer actually takes effect with its declared variant
and semantics: the declared tutor or rule, learner, subject, learning objective,
learning objective, prerequisites, lessons and order, current lesson, alternatives,
basis and evidence, confidence and uncertainty, benefit, cost, risk,
scope, limits, start point or condition, relevance window and
expiry, effect, channel, complete/skip/leave/opt-out path, completion
criteria, notification, proof, owner, acknowledgement, residual
obligation, and verification are present at that call site, verified in
the rendered layout, not assumed from the control name. - The result is
announced with its tutor or rule, subject, learning objective, current lesson,
alternatives, and start point; taught, partially taught, and not
taught read in words, and empty, loading, and failed states are named,
never an unpresented thing dressed as taught or an expired toast
dressed as instruction, a bare dash, a hidden hint, or a silently
swallowed read. - A destructive act on the tutorial is provably stated
before commit with focus on Cancel, including the downstream residual
obligation, and a still-open thing provably names its standing and
start point beside the control. - Visual, DOM, tab, and assistive
order agree in both directions; the value and its words stay together,
tutorial order stays subject to learner to learning objective to current lesson, and
no taught/open, learner/subject, or scope/elapsed pair is silently
reversed. - At 1440/1024/768/375 and 200% zoom, no tutor or rule,
learner, subject, learning objective, current lesson, scope, start point,
evidence, consequence, or action is hidden, clipped, or pushed into
page horizontal scroll, and actions keep the 32/44 floors. - Learner,
subject, and learning objective read from words beside the tutorial; removing colour
and badge styling loses no information. - Focus survives update and
re-render; tutorial controls are reachable by keyboard with effect and
start point announced, Escape and close do not silently complete,
skip, opt out, or decide the learning objective, a destructive edit confirms with
focus on Cancel, and the tutorial change never strands focus or removes
its value. - In forced-colors, no identity or state signal was secretly
carried by colour or tint; under reduced-motion, tutorial transitions
still without moving content.
A surface that cannot be verified is recorded as unverified with its
owner and next lesson, never rounded up to a pass. Green CI alone is
never tutorial acceptance, and code reading alone never passes an
effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the denominator counted on merged `dev`, script literals and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the variant, control pattern, and state standard before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared tutorial treatment and the pilot surface in one pull request per learning objective branch, titled with name and role; Frontend #2 adopts in its own sections. Variant, semantics, effect, and parity change together, never the surface now and parity later.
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
  of 62 keys are wired today. Tutorial state and empty text follow the
  same standard; no tutorial word is baked into markup in one language
  only. - **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer shell
  and the agent-detail connection; UI/UX owns text and acceptance; QA
  verifies; Frontend #2 owns drawer connection only in its own sections.
  The tutorial surface inside that drawer follows this process, and
  closing the drawer returns focus to the invoking action. This is a
  decision, not an implementation claim. - **P0 gates.** `entConfirm`
  initial focus on the danger button (`app.js:260`) and the shadowed
  `setBtnLoading` (`app.js:117` versus `1542`) with dead `aria-busy`
  block acceptance in every section until closed with merged evidence.
  No tutorial change waives either gate; a destructive tutorial action
  still confirms with focus on Cancel, and a busy action still announces
  busy. - D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale threshold or start point is invented; D3/D12/Q1
  require Backend/QA evidence, so no tutorial surface labels a thing
  taught, urgent, scarce, or socially proven from an invented
  presentation-point comparison, and no bulk-tutorial pattern is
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

Unlike denominators are never added, averaged, or turned into one
tutorial score. The tutorial change names the single denominator it
moves; moving a tally requires merged evidence re-measured on that
denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2 one
family with named variants and semantics only, C3 learner and lesson
identity in words, C4 tutor or rule, learner, subject, learning objective,
prerequisites, lessons and order, current lesson, alternatives, basis and
evidence, confidence and uncertainty, benefit, cost, risk, scope,
start point or condition, relevance window and expiry, effect,
channel, complete/skip/leave/opt-out path, completion criteria,
notification, proof, acknowledgement, residual obligation, and named
states stated, C5 direction and values honest in FA/RTL and EN/LTR, C6
keyboard, touch, RTL, and forced-colors, C7 P0 gate closed, C8
screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is the only
pass; family and semantics, learner and lesson identity, tutor or rule,
learner, subject, learning objective, prerequisites, lessons and order, current
lesson, alternatives, basis and evidence, confidence and uncertainty,
benefit, cost, risk, scope, start point or condition, relevance
window and expiry, channel or surface, effect,
complete/skip/leave/opt-out path, completion criteria, notification,
proof, owner, acknowledgement and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because onboarding,
wizard and guided-step labels, suggested fix, and hint, dialog close,
and toast expiry read in words while tutor or rule, learner, subject,
learning objective, prerequisites, lessons, current lesson, alternatives, basis
and evidence, benefit, cost, risk, scope, start point, relevance
limit, effect of leaving it, channel, complete/skip/leave/opt-out path,
completion criteria, notification, proof, owner, acknowledgement, and
residual obligation never appear together, with unknown, loading, and
failed collapsed into absences and no forced-colors layer, while both
P0 gates and screenshot evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| TUT1 | Manager verdict adopting this tutorial process | Manager, UI/UX |
| TUT2 | One tutorial family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| TUT3 | Tutor or rule, learner, subject, learning objective, prerequisites, lessons and order, current lesson, alternatives, basis and evidence, confidence and uncertainty, benefit, cost, risk, scope, limits, start point or condition, relevance window and expiry, channel or surface, effect, complete/skip/leave/opt-out path, completion criteria, notification, proof, owner, acknowledgement, residual obligation, exit, verification, and consequence declared for every variant, FA and EN | Frontend #1, Backend |
| TUT4 | Learner, subject, learning objective, and current lesson in words beside the subject, never silent tutorial or a collapsed Not Now label | Frontend #1, QA |
| TUT5 | Unknown, loading, and failed tutorial states named, decision recorded or not | Frontend #2, Backend |
| TUT6 | Direction parity visual/DOM/tab/assistive, subject-to-learner-to-learning objective-to-current-lesson order both directions | Frontend #2, UI/UX |
| TUT7 | One control pattern per variant, consequence and exit before commit, focus survival | Frontend #1, QA |
| TUT8 | Tutorial state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| TUT9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| TUT10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next onboarding, tutorial, hint, suggestion,
recommendation, default, wizard, help, autopilot decision, scheduling,
dialog, drawer, toast, banner, or feedback change so variant, tutor or
rule, learner, subject, learning objective, prerequisites, lessons and order,
current lesson, alternatives, basis and evidence, confidence and
uncertainty, benefit, cost, risk, scope, start point or condition,
relevance window and expiry, channel or surface, effect,
complete/skip/leave/opt-out path, completion criteria, notification,
proof, owner, acknowledgement, and residual obligation apply from the
start. It takes its exact place after a fresh manager verdict; the
design-docs index update remains last, after a recount.
