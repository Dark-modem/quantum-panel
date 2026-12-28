# Guidance process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (guidance presentation, naming, variants,
subject and step identity, acknowledgement, keyboard and touch
behaviour, and visual acceptance). Scope: the six sections `dashboard`,
`agents`, `topologies`, `tunnels`, `cores`, and `benchmark`. This
document governs every guidance relied on by an operator — sequenced
instruction from a named guide or rule that helps a named operator
complete a named task on a named subject, and the proof that it was
guidance rather than a hint, suggestion, recommendation, nudge,
onboarding, wizard, help reference, tutorial or walkthrough, reminder,
notification, mandate, default, scheduling, or silent steering: the
guide or rule, the operator, the subject and task, the goal,
prerequisites, the steps and their order, the current step and
progress, alternatives and exit, any basis and its uncertainty, the
possible benefit, cost, and risk, the scope and limits, the relevance
point or condition, the relevance window and expiry, the channel or
surface, the effect of following, skipping, leaving, or opting out,
completion criteria, the proof and acknowledgement, the residual
obligation, and what happens when guidance is partial, conditional,
repeated, interrupted, superseded, or never established. It is
distinct from hint, suggestion, recommendation, nudge, onboarding,
wizard, help, tutorial, walkthrough, decline, dismissal, opt-out,
withdrawal, consent, permission, acknowledgement, notification,
reminder, escalation, remedy, recovery, expiry, scheduling, and
deletion: a hint explains one field or state locally, a suggestion
floats one option, a recommendation asserts a preferred option, a
nudge makes an action salient, onboarding introduces first use, a
wizard collects a form in steps, help is reference material, a
tutorial or walkthrough tours a surface, a reminder re-presents an
existing obligation, a notification delivers a message, a mandate
removes choice, a default pre-selects it, scheduling creates planned
work, consent grants permission, and expiry ends a surface by time,
while guidance sequences instruction toward a named task outcome
without changing the default, the available alternatives, the price of
leaving it, or the underlying obligation — its exact guide or rule,
operator, subject, task, goal, prerequisites, steps, current step,
alternatives, basis and uncertainty, benefit, cost, risk, scope,
relevance point or condition, relevance limit, channel, effect of
following, skipping, leaving, or opting out, quantifier (this one,
each, both, all, or none), completion criteria, proof, owner,
acknowledgement, residual obligation, exit, and what it does not
cover. A Help, Guide, or hint label with no guide, task, steps, and
cost of leaving it is never by itself governed guidance, a preselected
option is a default rather than guidance, a ranked preferred option is
a recommendation, closing a dialog or pressing Cancel is decline,
cancellation, or dismissal rather than guidance, a toast timing out is
expiry, a scheduled restart or backup is scheduling, a Waiting label
is pending, silence is never consent or refusal, and a disabled or
absent control is never by itself guidance. An operator can follow
guidance for one task and choose another path, receive guidance on one
subject and not its downstream consumers, and leave an optional guide
while an existing obligation remains fully in force; absence of a
guidance statement is never proof that the task was completed, skipped,
resolved, scheduled, or still open unless the guide, subject, scope,
relevance point, and denominator are named. Two guidance claims
derived from one click, poll, or push are never independent claims. A
private key, token, recovery code, or secret beside the guidance
result is never guidance text and is never re-shown. It changes no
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
| Guidance presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared guidance treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Guide or rule, operator, subject, task, goal, prerequisites, steps and order, current step, alternatives, basis and evidence, confidence and uncertainty, benefit, cost, risk, scope, limits, relevance point or condition, relevance window and expiry, channel or surface, effect, follow/skip/leave/opt-out path, completion criteria, notification, proof, owner, acknowledgement, residual obligation, exit, verification, and consequence semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does not own a
fix. UI/UX does not implement panel code unless a manager task
explicitly expands scope. Backend publishes the guide or rule, operator,
subject, task, goal, prerequisites, steps and order, current step,
alternatives, basis and evidence, confidence and uncertainty, benefit,
cost, risk, scope, limits, relevance point or condition, relevance
window and expiry, channel or surface, effect, follow/skip/leave/opt-out
path, completion criteria, notification, proof, owner, acknowledgement,
residual obligation, exit, and verification; UI/UX states how that
guidance is presented, named, and reached. Neither may invent the
other's half: the guidance surface never states a benefit, risk,
urgency, social proof, scarcity, step, or completion Backend did not
publish, and no guidance is derived from a failed fetch, a timeout, a
disabled control, a raw error string, or a guess that silence means
consent, refusal, or indifference. Credential and server-token guidance
semantics stay with DevOps; Backend publishes the operator-facing
guidance fact.

## 2. Guidance on merged `dev` today

No guidance component ships, and sequenced instruction is rebuilt per
surface under competing words. Across the twenty-one panel script,
markup, and style files checked on merged `dev`, `guidance` appears
zero times, `guide` three, the only `guided` is an Add-agent comment
(`index.html:3635`), `help` 190, `tutorial` and `walkthrough` zero,
`onboarding` three, `hint` 509, `suggest` 41, `recommend` 37, the only
`nudge` is a chart-comment verb (`app.js:2952`), `remind` and `snooze`
zero, `dismiss` 12, `cancel` 117, and `forced-colors` zero. Whether a
label is sequenced guidance, a local hint, a floated suggestion, a
ranked recommendation, first-run onboarding, a wizard form, or mere
help reference is carried by adjacency and local labels, and no
surface names the guide or rule, operator, subject, task, goal,
prerequisites, steps and order, current step, alternatives, basis and
evidence, confidence and uncertainty, benefit, cost, risk, scope,
relevance point, relevance limit, effect of leaving it, channel,
follow/skip/leave/opt-out path, completion criteria, proof, owner,
residual obligation, and what the guidance does not cover beside the
control it stands over.
Onboarding is the clearest would-be guidance grammar and still hides
its task state. The onboarding card offers Open Setup, Not Now, and
Dismiss (`app.js:1087-1091`), yet Not Now and the close control both
write the same `quantum_onb_done` flag (`app.js:9376-9377`), and a
stored flag hides the card on later loads (`app.js:9370-9372`). No
surface names the goal, prerequisites, steps, current step, whether
setup remains owed, when guidance may return, how often, or how the
operator opts out, so guided, ignored, declined, dismissed, and done
share one boolean.
Wizard and guided-step labels form a second grammar, form progress and
instruction fused. Add-agent is described as one guided step that
mints the code and install command (`index.html:3635`), Matrix is
called both default and recommended (`app.js:12742-12743`,
`wizard.js:313`, `wizard.js:327`), and Auto dial and Auto Pool are
labelled recommended (`app.js:874`, `app.js:907`). Yet no surface
names why a step follows another, which alternatives remain equally
available, what skipping costs, or what completes the task, so
guidance, wizard collection, recommendation, and preselection share
one step.
Suggested fix is a third grammar, evidence and action fused. The
ctunnel board promises the best method suggested at the end
(`app.js:707`), diagnosis renders a suggested fix beside an Apply fix
button (`app.js:8491-8495`), and board code distinguishes a suggestion
from passive historical measurements (`app.js:10354-10366`) before
marking one method Recommended by the board (`app.js:10445`). Yet no
surface names the operator, prerequisites, step order, the benefit,
cost, and risk of applying, the relevance limit, completion criteria,
or the opt-out, so measured recommendation, optional suggestion,
sequenced guidance, and required repair share one primary button.
Hint, dialog close, and toast expiry form a fourth grammar,
explanation and disappearance with no declared guidance. Hints explain
fields and states throughout the panel, the enterprise confirm modal
resolves one boolean for the negative button, close, backdrop, and
cleanup (`app.js:249-270`) with initial focus on the danger button
(`app.js:260`), and a toast is removed by Dismiss, its life timer, or
queue pressure (`app.js:52-61`). Yet no surface names whether a hint
guides a task or merely explains it, whether closing leaves guidance
or only removes its surface, or what remains open, so guided, left,
dismissed, and expired share one `false`, one hint, or one empty
space.
`title=` appears 117 times across the checked files with no declared
rule for which guidance explanation a surface uses.

## 3. The guidance contract

- **Guidance must earn its place.** The guidance surface is presented
  only when it names a real, Backend-published guide or rule, operator,
  subject, task, goal, prerequisites, steps and order, current step,
  alternatives, basis and evidence, confidence and uncertainty,
  benefit, cost, risk, scope, limits, relevance point or condition,
  relevance window and expiry, channel or surface, effect,
  follow/skip/leave/opt-out path, completion criteria, notification,
  guidance proof, owner, acknowledgement, residual obligation, exit,
  verifier, verification, and consequence, and a manager verdict
  records why that variant, rather than a hint, a state word, an error
  label, a suggestion, a recommendation, a default, scheduling, or
  direct labelling, carries the meaning. Guidance never creates
  urgency, scarcity, social proof, benefit, risk, consent, a step, or
  a completed task Backend did not publish, never changes a default or
  preselects an option, never substitutes for a heading, caption, or
  empty state, and operational status is never carried by guidance
  alone. Inventing the guidance dialect per section, and calling
  guidance, hint, suggestion, recommendation, nudge, onboarding,
  wizard, help, default, mandate, decline, dismissal, scheduling,
  pending, expiry, and silence the same guidance without declared
  semantics, are forbidden. Dark patterns are forbidden:
  confirm-shaming, false urgency or scarcity, invented social proof,
  hidden or unequal alternatives, preselection, obstruction, nagging
  past the relevance limit, and making leaving costlier than
  following.
- **One family, named variants, declared semantics.** Guidance is
  exactly one of: sequenced guidance (named steps in order toward a
  named goal, alternatives and leaving equally available); contextual
  guidance (instruction beside the named subject at the relevance
  point, current step named); resumable guidance (interrupted guidance
  resumed at a named step, progress and residual obligation named);
  no-guidance (nothing is sequenced, named in words rather than
  forcing a path); stale or superseded guidance (relevance has lapsed
  or newer evidence replaces it, named in words); partial guidance
  (named part guided, remainder explicitly not guided or still open);
  conditional guidance (steps hold only under the named condition);
  repeated guidance (presented again only inside its relevance window,
  count and maximum named); opted-out guidance (operator has stopped
  this class, named in words and honoured); declared not guidance —
  hint (local explanation), suggestion, recommendation, nudge,
  onboarding, wizard, help reference, tutorial or walkthrough, ranking,
  default or preselection, mandate or refusal, reminder, notification,
  decline, dismissal, or scheduling; or internal handling declared as
  not guidance (pending, hold, timer expiry, queue eviction, re-render
  hiding, failure, timeout, or silence with no instruction). Each
  variant states its guide or rule, operator, subject, task, goal,
  prerequisites, steps, current step, alternatives, basis and
  evidence, confidence and uncertainty, benefit, cost, risk, scope,
  limits, relevance point or condition, expiry, effect of following,
  skipping, leaving, or opting out, channel,
  follow/skip/leave/opt-out path, completion criteria, notification,
  proof, owner, acknowledgement, residual obligation, exit, and
  verification in the same declaration and is never a second badge,
  toast, or bare dash in guidance clothing.
- **Guidance never shrinks silently.** Guidance about one task never by
  itself discharges the wider question: every guidance names what task
  was guided, which steps and alternatives remain open now, what
  leaving it costs (nothing, unless Backend publishes otherwise), and
  who still owes any residual obligation, partial guidance is named
  partial in words, and a downstream acknowledgement never discharges
  an upstream residual obligation early. Guidance wider than the
  declared scope, presented past its expiry, or guiding a step outside
  the published limit is exceeded or still open, named in words, and
  never silently clamped, extended, or repeated.
- **Guided, partially guided, and not guided are three facts.** Guided
  names a named guide or rule transparently sequencing instruction for
  the named task on the named subject inside its scope, limits, and
  relevance point, with alternatives and leaving still available;
  partially guided names the part guided and the part explicitly not
  guided or still open; and not guided names a hint, suggestion,
  recommendation, nudge, onboarding, wizard, help, mandate, default,
  reminder, notification, decline, dismissal, expiry, scheduling,
  pending, or a thing never presented. Conditionally guided,
  repeatedly guided, interrupted, resumed, left, opted out,
  superseded, undetermined, unreported, replaced, and not applicable
  are further distinct facts. Each is named in words and never
  collapsed into one badge, toast, dash, disabled control, or error
  signal. A guided thing is never merely hidden, preselected,
  required, resolved, or absent, consent or refusal is never inferred
  from silence, a timeout, or a vanished surface alone, and a guided
  operator is never the owner by adjacency.
- **Guide and relevance point are stated in words, never silent
  guidance.** Every surface names its guide or rule, operator, subject,
  task, goal, prerequisites, steps and order, current step,
  alternatives, basis and evidence, confidence and uncertainty,
  benefit, cost, risk, scope and limits, the relevance point or
  condition, the relevance window and expiry, the effect of following,
  skipping, leaving, or opting out, the follow/skip/leave/opt-out
  path, completion criteria, the notification, the guidance proof, the
  owner, the acknowledgement, the residual obligation, the verifier,
  the presentation time, and what the guidance does not cover beside
  the control, in FA and EN. Latin technical values, times, and dates
  sit in `<bdi>`; counts, durations, and identifiers are never mirrored
  or reordered, and FA Jalali and EN Gregorian dates are never
  interchanged silently. Guidance that cannot name its guide or rule,
  task, steps, alternatives, and cost of leaving it is not presented
  as guidance.
- **Steps, relevance, and opt-out are explicit.** Step order, evidence,
  condition, and relevance are different promises and are never
  interchanged: the surface states the goal, prerequisites, each step
  and why it follows, the current step, any basis offered and its
  uncertainty, which alternatives remain, what would withdraw the
  guidance, what following, skipping, and leaving each cost, how long
  it stays valid, what completes the task, and how the operator
  leaves, defers, or opts out of the class. Leaving guidance is
  costless unless Backend publishes a real consequence in words; a
  stored flag never converts leaving into completion or consent; and
  guidance is never presented as the decision itself.
- **Scheduling, pending, and expiry are not guidance.** A scheduled
  restart or backup, a pending or Waiting label, a preselected
  default, timer expiry, queue eviction, re-render hiding, navigation
  away, and loss of focus happen without transparent instruction and
  are named as such, never as guided or acknowledged. An error or
  action prompt that must be seen follows the feedback standard and is
  not guided into silence; where guidance is allowed, every
  alternative remains reachable by a named path of equal dignity.
- **Leaving and opting out survive the guidance.** Follow, skip, leave,
  defer, and opt-out paths are named before commit, remain reachable
  by keyboard, and carry equal dignity; none is hidden, shamed, or
  made costlier than following. Focus after any choice lands on the
  invoking control or a named successor, never on the document body by
  accident, and the result, including any relevance or opt-out state,
  is announced in words.
- **Keyboard, touch, direction, and forced-colors.** Guidance controls
  are reachable and operable by keyboard, Escape behaviour is declared
  per variant and never silently follows, skips, or decides the task,
  and touch targets keep the 32px floor and 44px preferred size.
  Visual, DOM, tab, and assistive order agree in FA/RTL and EN/LTR,
  with the relevance point beside the current step in both directions.
  In forced-colors, operator, subject, and step identity and state
  survive in system colours and words; under reduced-motion, guidance
  still happens without moving content or implying a decision that did
  not happen.

## 4. Proposal gate

Every guidance change is one record naming: the change class (add,
re-variant, re-word, restyle, remove); why a hint, a state word, an
error label, a suggestion, a recommendation, a nudge, a default,
scheduling, or direct labelling cannot carry the meaning as well; the
guide or rule, operator, subject, task, goal, prerequisites, steps and
order, current step, alternatives, basis and evidence, confidence and
uncertainty, benefit, cost, risk, scope, limits, relevance point or
condition, relevance window and expiry, effect, channel,
follow/skip/leave/opt-out path, completion criteria, notification,
proof, owner, acknowledgement, residual obligation, exit, verification
anchor, and consequence semantics as published by Backend, including
what happens on silence, leaving, failure, compromise, loss, expiry,
replacement, partial or conditional guidance, interrupted, left, or
opted-out guidance, and escalation and when the guidance takes effect;
the variant and its control pattern and guided/partially-guided/not-guided
standard; the surfaces and sections affected; the guide or rule,
operator, subject, task, steps, relevance point, scope, and call-site
denominator counted on merged `dev` before the change, script-injected
markup included; guidance wording in FA and EN; truncation, wrap, and
scroll behaviour; direction behaviour in FA/RTL and EN/LTR; the
executing and accepting owners; the single denominator that will move;
and the rollback, which is the exact merge commit to revert. A record
missing any field is returned, not accepted. Repurposing guidance to
fake a decision, hide a still-open thing, widen the guidance silently,
exceed the relevance limit, preselect an option, shame or obstruct
leaving it, shrink the residual obligation silently, or carry state is
forbidden. No data, threshold, relevance point, or effect is invented
here; a still-open claim stays unbuilt. An assessment without a manager
verdict changes nothing and receives no credit; a pending pull request
never moves a tally.

## 5. Guidance verification, every change

Guidance is per task and relevance point, never per prompt in
isolation, in FA and EN, light and dark.
- Every guidance answer actually takes effect with its declared variant
and semantics: the declared guide or rule, operator, subject, task,
goal, prerequisites, steps and order, current step, alternatives,
basis and evidence, confidence and uncertainty, benefit, cost, risk,
scope, limits, relevance point or condition, relevance window and
expiry, effect, channel, follow/skip/leave/opt-out path, completion
criteria, notification, proof, owner, acknowledgement, residual
obligation, and verification are present at that call site, verified in
the rendered layout, not assumed from the control name. - The result is
announced with its guide or rule, subject, task, current step,
alternatives, and relevance point; guided, partially guided, and not
guided read in words, and empty, loading, and failed states are named,
never an unpresented thing dressed as guided or an expired toast
dressed as instruction, a bare dash, a hidden hint, or a silently
swallowed read. - A destructive act on the guidance is provably stated
before commit with focus on Cancel, including the downstream residual
obligation, and a still-open thing provably names its standing and
relevance point beside the control. - Visual, DOM, tab, and assistive
order agree in both directions; the value and its words stay together,
guidance order stays subject to operator to task to current step, and
no guided/open, operator/subject, or scope/elapsed pair is silently
reversed. - At 1440/1024/768/375 and 200% zoom, no guide or rule,
operator, subject, task, current step, scope, relevance point,
evidence, consequence, or action is hidden, clipped, or pushed into
page horizontal scroll, and actions keep the 32/44 floors. - Operator,
subject, and task read from words beside the guidance; removing colour
and badge styling loses no information. - Focus survives update and
re-render; guidance controls are reachable by keyboard with effect and
relevance point announced, Escape and close do not silently follow,
skip, opt out, or decide the task, a destructive edit confirms with
focus on Cancel, and the guidance change never strands focus or removes
its value. - In forced-colors, no identity or state signal was secretly
carried by colour or tint; under reduced-motion, guidance transitions
still without moving content.
A surface that cannot be verified is recorded as unverified with its
owner and next step, never rounded up to a pass. Green CI alone is
never guidance acceptance, and code reading alone never passes an
effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the denominator counted on merged `dev`, script literals and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the variant, control pattern, and state standard before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared guidance treatment and the pilot surface in one pull request per task branch, titled with name and role; Frontend #2 adopts in its own sections. Variant, semantics, effect, and parity change together, never the surface now and parity later.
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
  of 62 keys are wired today. Guidance state and empty text follow the
  same standard; no guidance word is baked into markup in one language
  only. - **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer shell
  and the agent-detail connection; UI/UX owns text and acceptance; QA
  verifies; Frontend #2 owns drawer connection only in its own sections.
  The guidance surface inside that drawer follows this process, and
  closing the drawer returns focus to the invoking action. This is a
  decision, not an implementation claim. - **P0 gates.** `entConfirm`
  initial focus on the danger button (`app.js:260`) and the shadowed
  `setBtnLoading` (`app.js:117` versus `1542`) with dead `aria-busy`
  block acceptance in every section until closed with merged evidence.
  No guidance change waives either gate; a destructive guidance action
  still confirms with focus on Cancel, and a busy action still announces
  busy. - D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale threshold or relevance point is invented; D3/D12/Q1
  require Backend/QA evidence, so no guidance surface labels a thing
  guided, urgent, scarce, or socially proven from an invented
  presentation-point comparison, and no bulk-guidance pattern is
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
guidance score. The guidance change names the single denominator it
moves; moving a tally requires merged evidence re-measured on that
denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2 one
family with named variants and semantics only, C3 operator and step
identity in words, C4 guide or rule, operator, subject, task, goal,
prerequisites, steps and order, current step, alternatives, basis and
evidence, confidence and uncertainty, benefit, cost, risk, scope,
relevance point or condition, relevance window and expiry, effect,
channel, follow/skip/leave/opt-out path, completion criteria,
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
pass; family and semantics, operator and step identity, guide or rule,
operator, subject, task, goal, prerequisites, steps and order, current
step, alternatives, basis and evidence, confidence and uncertainty,
benefit, cost, risk, scope, relevance point or condition, relevance
window and expiry, channel or surface, effect,
follow/skip/leave/opt-out path, completion criteria, notification,
proof, owner, acknowledgement and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because onboarding,
wizard and guided-step labels, suggested fix, and hint, dialog close,
and toast expiry read in words while guide or rule, operator, subject,
task, goal, prerequisites, steps, current step, alternatives, basis
and evidence, benefit, cost, risk, scope, relevance point, relevance
limit, effect of leaving it, channel, follow/skip/leave/opt-out path,
completion criteria, notification, proof, owner, acknowledgement, and
residual obligation never appear together, with unknown, loading, and
failed collapsed into absences and no forced-colors layer, while both
P0 gates and screenshot evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| GDN1 | Manager verdict adopting this guidance process | Manager, UI/UX |
| GDN2 | One guidance family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| GDN3 | Guide or rule, operator, subject, task, goal, prerequisites, steps and order, current step, alternatives, basis and evidence, confidence and uncertainty, benefit, cost, risk, scope, limits, relevance point or condition, relevance window and expiry, channel or surface, effect, follow/skip/leave/opt-out path, completion criteria, notification, proof, owner, acknowledgement, residual obligation, exit, verification, and consequence declared for every variant, FA and EN | Frontend #1, Backend |
| GDN4 | Operator, subject, task, and current step in words beside the subject, never silent guidance or a collapsed Not Now label | Frontend #1, QA |
| GDN5 | Unknown, loading, and failed guidance states named, decision recorded or not | Frontend #2, Backend |
| GDN6 | Direction parity visual/DOM/tab/assistive, subject-to-operator-to-task-to-current-step order both directions | Frontend #2, UI/UX |
| GDN7 | One control pattern per variant, consequence and exit before commit, focus survival | Frontend #1, QA |
| GDN8 | Guidance state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| GDN9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| GDN10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next onboarding, guidance, hint, suggestion,
recommendation, default, wizard, help, autopilot decision, scheduling,
dialog, drawer, toast, banner, or feedback change so variant, guide or
rule, operator, subject, task, goal, prerequisites, steps and order,
current step, alternatives, basis and evidence, confidence and
uncertainty, benefit, cost, risk, scope, relevance point or condition,
relevance window and expiry, channel or surface, effect,
follow/skip/leave/opt-out path, completion criteria, notification,
proof, owner, acknowledgement, and residual obligation apply from the
start. It takes its exact place after a fresh manager verdict; the
design-docs index update remains last, after a recount.
