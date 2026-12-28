# Recommendation process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (recommendation presentation, naming, variants,
subject and recommended-option identity, acknowledgement, keyboard and touch
behaviour, and visual acceptance). Scope: the six sections `dashboard`,
`agents`, `topologies`, `tunnels`, `cores`, and `benchmark`. This
document governs every recommendation relied on by an operator — a named recommender or rule transparently advising a named
operator toward a named preferred option on a named subject, while
alternatives and doing nothing remain genuinely available, and the
proof that it was a recommendation rather than a mandate, default change,
nudge or suggestion presented as fact, reminder, notification, snooze,
deferral, decline, dismissal, expiry, scheduling, or silent steering:
the recommender or rule, the operator, the subject and exact recommended
option, the alternatives, the basis and evidence, the expected
benefit, cost, and risk, the scope and limits, the validity point
or condition, the validity window and expiry, the channel or
surface, the effect of accepting, ignoring, declining, or opting out,
the proof and acknowledgement, the residual obligation, and what
happens when a recommendation is partial, conditional, repeated, missed,
superseded, or never established. It is distinct from
decline, rejection, refusal, cancellation, dismissal, opt-out,
withdrawal, consent, permission, acknowledgement, notification,
escalation, de-escalation, remedy, recovery, expiry, scheduling, and
deletion: a mandate or refusal removes choice, a default silently
pre-selects it, a nudge makes an option salient and a suggestion floats it without a preferred-option claim, a reminder re-presents an existing obligation, a
notification merely delivers a message, snooze silences a reminder
until a re-alert point, deferral postpones a decision to a return
point, decline is deliberately not accepting, dismissal removes a
surface, scheduling creates planned work, consent grants permission,
and expiry ends a surface by time, while a recommendation asserts that one named option is preferred on named criteria and evidence, with confidence, uncertainty, alternatives considered, and what would change the advice without changing the default, the
available alternatives, the price of ignoring it, or the underlying
obligation — its exact recommender or rule, operator, subject, recommended
option, alternatives, criteria, basis and evidence, confidence and uncertainty, benefit, cost, risk, scope,
validity point or condition, validity limit, channel, effect of
accepting, ignoring, declining, or opting out, quantifier (this one,
each, both, all, or none), proof, owner, acknowledgement, residual
obligation, exit, and what it does not cover. A Recommended or
Default label with no basis, alternatives, and cost of ignoring it is
never by itself a governed recommendation, a preselected option is a default
rather than a recommendation, closing a dialog or pressing Cancel is decline,
cancellation, or dismissal rather than recommendation, a toast timing out is
expiry, a scheduled restart or backup is scheduling, a Waiting label
is pending, silence is never consent or refusal, and a disabled or
absent control is never by itself a recommendation. An operator can be recommended
toward one action and choose another, be recommended on one subject and not
its downstream consumers, and ignore an optional prompt while an
existing obligation remains fully in force; absence of a recommendation
statement is never proof that the action was accepted, declined,
resolved, scheduled, or still open unless the recommender, subject, scope,
validity point, and denominator are named. Two recommendation claims derived from one click, poll,
or push are never independent claims. A private key, token, recovery
code, or secret beside the recommendation result is never recommendation text and is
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
| Recommendation presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared recommendation treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Recommender or rule, operator, subject, recommended option, alternatives, criteria, basis and evidence, confidence and uncertainty, benefit, cost, risk, scope, limits, validity point or condition, validity window and expiry, channel or surface, effect, accept/decline/dismiss/defer/opt-out path, notification, proof, owner, acknowledgement, residual obligation, exit, verification, and consequence semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does not own a
fix. UI/UX does not implement panel code unless a manager task
explicitly expands scope. Backend publishes the recommender or rule, operator, subject, recommended
option, alternatives, criteria, basis and evidence, confidence and uncertainty, benefit, cost, risk, scope,
limits, validity point or condition, validity window and expiry, channel or surface, effect, accept/decline/dismiss/defer/opt-out path, notification, proof,
owner, acknowledgement, residual obligation, exit, and verification;
UI/UX states how that recommendation is presented, named, and reached. Neither
may invent the other's half: the recommendation surface never states a benefit,
risk, urgency, social proof, scarcity, or recommended option Backend did
not publish, and no recommendation is derived from a failed fetch, a timeout, a
disabled control, a raw error string, or a guess that silence means
consent, refusal, or indifference. Credential and server-token recommendation semantics
stay with DevOps; Backend publishes the operator-facing recommendation fact.

## 2. Recommendation on merged `dev` today

No recommendation component ships, and advice toward a preferred option
is rebuilt per surface under competing words. Across the twenty-one
panel script, markup, and style files checked on merged `dev`, the
only `nudge` is a chart-comment verb (`app.js:2952`), while
`recommend` appears 37 times, `suggest` 41, `hint` 509, `optional`
56, `default` 260, `remind` and `snooze` zero, `dismiss` 12, `cancel`
117, and `forced-colors` zero. Whether a label is transparent
advice, a mere suggestion, a preselected default, a
required repair, or mere explanatory hint is carried by adjacency and
local labels, and no surface names the recommender or rule, operator,
subject, recommended option, alternatives, criteria, basis and evidence, confidence and uncertainty, benefit,
cost, risk, scope, validity point, validity limit, effect of
ignoring it, channel, accept/decline/dismiss/defer/opt-out path, proof,
owner, residual obligation, and what the recommendation does not cover beside
the control it stands over.
Recommended and Default labels are the clearest would-be recommendation grammar
and still hide their basis. Auto dial and Auto Pool are labelled
recommended (`app.js:874`, `app.js:907`), Matrix is called both
default and recommended (`app.js:12742-12743`, `wizard.js:313`,
`wizard.js:327`), yet no surface names why, what evidence would change
the advice, which alternatives remain equally available, or what
ignoring the label costs, so transparent advice, mere suggestion, and preselection share one badge.
Suggested best and suggested fix form a second grammar, evidence and
action fused. The ctunnel board promises the best method suggested at
the end (`app.js:707`), diagnosis renders a suggested fix beside an
Apply fix button (`app.js:8491-8495`), and board code distinguishes a
suggestion from passive historical measurements (`app.js:10354-10366`)
before marking one method Recommended by the board (`app.js:10445`).
Yet no surface names the operator, the alternatives not suggested,
the benefit, cost, and risk of applying, the validity limit, or the
opt-out, so a measured recommendation, an optional suggestion, and a
required repair share one primary button.
Onboarding Not Now is a third grammar, an optional prompt whose exit
is indistinguishable from completion. The onboarding card offers Open
Setup, Not Now, and Dismiss (`app.js:1087-1091`), yet Not Now and the
close control both write the same `quantum_onb_done` flag
(`app.js:9376-9377`), and a stored flag hides the card on later loads
(`app.js:9370-9372`). No surface names whether setup remains owed,
when advice may return, how often, or how the operator opts
out, so ignored, declined, dismissed, and done share one boolean.
Hint, dialog close, and toast expiry form a fourth grammar,
explanation and disappearance with no declared advice. Hints
explain fields and states throughout the panel, the enterprise
confirm modal resolves one boolean for the negative button, close,
backdrop, and cleanup (`app.js:249-270`) with initial focus on the
danger button (`app.js:260`), and a toast is removed by Dismiss, its
life timer, or queue pressure (`app.js:52-61`). Yet no surface names
whether a hint advises an action or merely explains it, whether
closing declines the suggestion or only removes its surface, or what
remains open, so recommended, declined, dismissed, and expired share one
`false`, one hint, or one empty space.
`title=` appears 117 times across the checked files with no declared
rule for which recommendation explanation a surface uses.

## 3. The recommendation contract

- **Recommendation must earn its place.** The recommendation surface is presented
  only when it names a real, Backend-published recommender or rule, operator,
  subject, recommended option, alternatives, criteria, basis and evidence, confidence and uncertainty, benefit,
  cost, risk, scope, limits, validity point or condition,
  validity window and expiry, channel or surface, effect, accept/decline/dismiss/defer/opt-out path, notification,
  recommendation proof, owner, acknowledgement, residual obligation, exit,
  verifier, verification, and consequence, and a manager verdict records
  why that variant, rather than a state word, an error label, a factual
  recommendation, a default, scheduling, or direct labelling, carries
  the meaning. A recommendation never creates urgency, scarcity, social proof,
  benefit, risk, consent, or an accepted or resolved subject Backend
  did not publish, never changes a default or preselects an option,
  never substitutes for a heading, caption, or empty state, and
  operational status is never carried by the recommendation alone. Inventing the
  recommendation dialect per section, and calling recommendation, suggestion, nudge,
  default, mandate, decline, dismissal, scheduling, pending, expiry,
  and silence the same recommendation without declared semantics, are forbidden.
  Dark patterns are forbidden: confirm-shaming, false urgency or
  scarcity, invented social proof, hidden or unequal alternatives,
  preselection, obstruction, nagging past the validity limit, and
  making ignoring costlier than accepting.
- **One family, named variants, declared semantics.** Recommendation is
  exactly one of: ranked recommendation (options are ordered on named criteria, alternatives and doing nothing equally available);
  default-adjacent recommendation (the recommended option is highlighted beside
  an unchanged, explicitly named default, never preselected);
  evidence recommendation (a measured suggestion names its basis, uncertainty,
  and what would change it); tie or no-recommendation (evidence does not separate the options, named in words rather than forcing a winner);
  stale or superseded recommendation (validity has lapsed or newer evidence replaces it, named in words); partial recommendation (named part advised,
  remainder explicitly not advised or still open); conditional
  recommendation (advice holds only under the named condition);
  repeated recommendation (presented again only inside its validity window, count and maximum named); opted-out recommendation (operator has stopped this class,
  named in words and honoured); declared not recommendation — nudge (salience without a preferred-option claim), suggestion (floated without criteria), ranking without a preferred option, default or
  preselection, mandate or refusal, reminder, notification, decline,
  dismissal, or scheduling; or internal handling declared as not
  recommendation (hint, pending, hold, timer expiry, queue eviction, re-render
  hiding, failure, timeout, or silence with no advice). Each
  variant states its recommender or rule, operator, subject, suggested
  action, alternatives, criteria, basis and evidence, confidence and uncertainty, benefit, cost, risk,
  scope, limits, validity point or condition, expiry,
  effect of accepting, ignoring, declining, or opting out, channel,
  accept/decline/dismiss/defer/opt-out path, notification, proof, owner,
  acknowledgement, residual obligation, exit, and verification in the
  same declaration and is never a second badge, toast, or bare dash in
  recommendation clothing.
- **Recommendation never shrinks silently.** A recommendation about one subject never
  by itself discharges the wider question: every recommendation names what action was
  advised, which alternatives remain open now, what ignoring it
  costs (nothing, unless Backend publishes otherwise), and who still
  owes any residual obligation, a partial recommendation is named partial in
  words, and a downstream acknowledgement never discharges an upstream
  residual obligation early. A recommendation wider than the declared scope,
  presented past its expiry, or suggesting an action
  outside the published limit is exceeded or still open, named in
  words, and never silently clamped, extended, or repeated.
- **Recommended, partially recommended, and not recommended are three facts.**
  Recommended names a named recommender or rule transparently advising the
  named preferred option on the named subject inside its scope, limits,
  and validity point, with alternatives and doing nothing still
  available; partially recommended names the part advised and the part
  explicitly not advised or still open; and not recommended names a
  mandate, default, nudge, suggestion, reminder, notification,
  decline, dismissal, expiry, scheduling, pending, or a thing never
  presented. Conditionally recommended, repeatedly recommended, ignored,
  declined, opted out, superseded, undetermined, unreported, replaced,
  and not applicable are further distinct facts.
  Each is named in words and never collapsed into one badge, toast, dash,
  disabled control, or error signal. A recommended thing is never merely
  hidden, preselected, required, resolved, or absent, consent or
  refusal is never inferred from silence, a timeout, or a vanished
  surface alone, and a recommended operator is never the owner by adjacency.
- **Recommender and validity point are stated in words, never a silent
  recommendation.** Every surface names its recommender or rule, operator, subject, suggested
  action, alternatives, criteria, basis and evidence, confidence and uncertainty, benefit, cost, risk, scope
  and limits, the validity point or condition, the validity window
  and expiry, the effect of accepting, ignoring, declining, or
  opting out, the accept/decline/dismiss/defer/opt-out path, the notification, the recommendation
  proof, the owner, the acknowledgement, the residual obligation, the
  verifier, the presentation time, and what the recommendation does not cover
  beside the control, in FA and EN. Latin technical values, times, and
  dates sit in `<bdi>`; counts, durations, and identifiers are never
  mirrored or reordered, and FA Jalali and EN Gregorian dates are never
  interchanged silently. A recommendation that cannot name its recommender or rule, basis, alternatives, and
  cost of ignoring it is not presented as a recommendation.
- **Choice, validity, and opt-out are explicit.** Ranking, evidence,
  condition, and validity are different promises and are never
  interchanged: the surface states why this option is preferred, on what criteria and evidence, with what confidence and uncertainty, which alternatives were considered, and what would change the advice, what
  the alternatives are, what accepting and ignoring each cost, how long it stays valid, and how the operator declines, defers, or opts
  out of the class. Ignoring a recommendation is costless unless Backend
  publishes a real consequence in words; a stored flag never converts
  ignoring into completion or consent; and a recommendation is never presented
  as the decision itself.
- **Scheduling, pending, and expiry are not recommendation.** A scheduled
  restart or backup, a pending or Waiting label, a preselected
  default, timer expiry, queue eviction, re-render hiding, navigation
  away, and loss of focus happen without transparent advice
  and are named as such, never as recommended or acknowledged. An error or
  action prompt that must be seen follows the feedback standard and is
  not advised into silence; where a recommendation is allowed, every alternative
  remains reachable by a named path of equal dignity.
- **Ignoring and opting out survive the recommendation.** Accept, decline,
  dismiss, defer, and opt-out paths are named before commit, remain
  reachable by keyboard, and carry equal dignity; none is hidden,
  shamed, or made costlier than accepting. Focus after any choice lands
  on the invoking control or a named successor, never on the document
  body by accident, and the result, including any validity or opt-out
  state, is announced in words.
- **Keyboard, touch, direction, and forced-colors.** Recommendation controls
  are reachable and operable by keyboard, Escape behaviour is declared
  per variant and never silently accepts, declines, or decides the subject, and
  touch targets keep the 32px floor and 44px preferred size. Visual,
  DOM, tab, and assistive order agree in FA/RTL and EN/LTR, with the
  validity point beside the recommended option in both directions. In
  forced-colors, operator, subject, and recommended-option identity and state
  survive in system colours and words; under reduced-motion, recommendation
  still happens without moving content or implying a decision that did
  not happen.

## 4. Proposal gate

Every recommendation change is one record naming: the change class (add, re-
variant, re-word, restyle, remove); why a state word, an error label, a mere suggestion, a nudge, a default,
scheduling, or direct labelling cannot carry the meaning as well; the
recommender or rule, operator, subject, recommended option, alternatives, criteria, basis and evidence, confidence and uncertainty, benefit, cost, risk, scope, limits, validity point
or condition, validity window and expiry, effect, channel, accept/decline/dismiss/defer/opt-out path,
notification, proof, owner, acknowledgement, residual obligation, exit,
verification anchor, and consequence semantics as published by Backend,
including what happens on silence, decline, failure, compromise, loss,
expiry, replacement, partial or conditional recommendation, an ignored, declined, or opted-out recommendation, and escalation and when the recommendation takes effect; the variant and
its control pattern and recommended/partially-recommended/not-recommended
standard; the surfaces and sections affected; the recommender or rule, operator, subject, recommended option, alternatives,
validity point, scope, and call-site denominator counted on merged `dev` before
the change, script-injected markup included; recommendation wording in FA and
EN; truncation, wrap, and scroll behaviour; direction behaviour in
FA/RTL and EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the exact merge
commit to revert. A record missing any field is returned, not accepted.
Repurposing recommendation to fake a decision, hide a still-open thing, widen
the recommendation silently, exceed the validity limit, preselect an option,
shame or obstruct ignoring it, shrink the residual obligation
silently, or carry state is forbidden. No data,
threshold, validity point, or effect is invented here; a still-open claim
stays unbuilt. An assessment without a manager verdict changes nothing
and receives no credit; a pending pull request never moves a tally.

## 5. Recommendation verification, every change

Recommendation is per subject and validity point, never per prompt in isolation,
in FA and EN, light and dark.
- Every recommendation answer actually takes effect with its declared variant
and semantics: the declared recommender or rule, operator, subject, recommended option, alternatives,
criteria, basis and evidence, confidence and uncertainty, benefit, cost, risk, scope, limits, validity point or condition, validity window and expiry,
effect, channel, accept/decline/dismiss/defer/opt-out path, notification, proof, owner,
acknowledgement, residual obligation, and verification are present at
that call site, verified in the rendered layout, not assumed from the
control name. - The result is announced with its recommender or rule, subject, recommended option,
alternatives, and validity point; recommended, partially recommended, and not
recommended read in words, and empty, loading, and failed states are named,
never an unpresented thing dressed as recommended or an expired toast
dressed as advice, a bare dash, a hidden hint, or a silently
swallowed read. - A destructive act on the recommendation is provably stated
before commit with focus on Cancel, including the downstream residual
obligation, and a still-open thing provably names its standing and
validity point beside the control. - Visual, DOM, tab, and assistive order
agree in both directions; the value and its words stay together, recommendation
order stays subject to operator to recommended option, and no recommended/open,
operator/subject, or scope/elapsed pair is silently reversed. - At
1440/1024/768/375 and 200% zoom, no recommender or rule, operator, subject, recommended option,
scope, validity point, evidence, consequence, or action is hidden,
clipped, or pushed into page horizontal scroll, and actions keep the
32/44 floors. - Operator, subject, and recommended option read from words beside
the recommendation; removing colour and badge styling loses no information. -
Focus survives update and re-render; recommendation controls are reachable by
keyboard with effect and validity point announced, Escape and close do not
silently accept, decline, opt out, or decide the subject, a destructive edit confirms with
focus on Cancel, and the recommendation change never strands focus or removes
its value. - In forced-colors, no identity or state signal was secretly
carried by colour or tint; under reduced-motion, recommendation transitions
still without moving content.
A surface that cannot be verified is recorded as unverified with its
owner and next step, never rounded up to a pass. Green CI alone is never
recommendation acceptance, and code reading alone never passes an effect or
wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the denominator counted on merged `dev`, script literals and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the variant, control pattern, and state standard before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared recommendation treatment and the pilot surface in one pull request per task branch, titled with name and role; Frontend #2 adopts in its own sections. Variant, semantics, effect, and parity change together, never the surface now and parity later.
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
  of 62 keys are wired today. Recommendation state and empty text follow the
  same standard; no recommendation word is baked into markup in one language
  only. - **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer shell
  and the agent-detail connection; UI/UX owns text and acceptance; QA
  verifies; Frontend #2 owns drawer connection only in its own sections.
  The recommendation surface inside that drawer follows this process, and
  closing the drawer returns focus to the invoking action. This is a
  decision, not an implementation claim. - **P0 gates.** `entConfirm`
  initial focus on the danger button (`app.js:260`) and the shadowed
  `setBtnLoading` (`app.js:117` versus `1542`) with dead `aria-busy`
  block acceptance in every section until closed with merged evidence.
  No recommendation change waives either gate; a destructive recommendation action
  still confirms with focus on Cancel, and a busy action still announces
  busy. - D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale threshold or validity point is invented; D3/D12/Q1
  require Backend/QA evidence, so no recommendation surface labels a thing
  recommended, urgent, scarce, or socially proven from an invented presentation-point comparison,
  and no bulk-recommendation pattern is introduced under D1.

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
recommendation score. The recommendation change names the single denominator it
moves; moving a tally requires merged evidence re-measured on that
denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2 one
family with named variants and semantics only, C3 operator and recommended-option
identity in words, C4 recommender or rule, operator, subject, recommended option, alternatives, criteria, basis and evidence, confidence and uncertainty, benefit, cost, risk, scope, validity point or condition, validity window and expiry, effect, channel,
accept/decline/dismiss/defer/opt-out path, notification, proof, acknowledgement, residual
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
pass; family and semantics, operator and recommended-option identity, recommender or rule, operator,
subject, recommended option, alternatives, criteria, basis and evidence, confidence and uncertainty, benefit, cost, risk, scope, validity point or condition,
validity window and expiry, channel or surface, effect, accept/decline/dismiss/defer/opt-out path, notification,
proof, owner, acknowledgement and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because Recommended and
Default labels, suggested best and suggested fix, onboarding Not Now,
and hint, dialog close, and toast expiry read in words while recommender or
rule, operator, subject, recommended option, alternatives, basis and
evidence, benefit, cost, risk, scope, validity point, validity
limit, effect of ignoring it, channel, accept/decline/dismiss/defer/opt-out
path, notification, proof, owner, acknowledgement, and residual
obligation never appear together, with unknown, loading, and
failed collapsed into absences and no forced-colors layer, while both P0
gates and screenshot evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| RCM1 | Manager verdict adopting this recommendation process | Manager, UI/UX |
| RCM2 | One recommendation family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| RCM3 | Recommender or rule, operator, subject, recommended option, alternatives, criteria, basis and evidence, confidence and uncertainty, benefit, cost, risk, scope, limits, validity point or condition, validity window and expiry, channel or surface, effect, accept/decline/dismiss/defer/opt-out path, notification, proof, owner, acknowledgement, residual obligation, exit, verification, and consequence declared for every variant, FA and EN | Frontend #1, Backend |
| RCM4 | Operator, subject, and recommended option in words beside the subject, never a silent recommendation or collapsed Not Now label | Frontend #1, QA |
| RCM5 | Unknown, loading, and failed recommendation states named, decision recorded or not | Frontend #2, Backend |
| RCM6 | Direction parity visual/DOM/tab/assistive, subject-to-operator-to-recommended-option order both directions | Frontend #2, UI/UX |
| RCM7 | One control pattern per variant, consequence and exit before commit, focus survival | Frontend #1, QA |
| RCM8 | Recommendation state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| RCM9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| RCM10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be decided
before the next onboarding, recommendation, default, hint, autopilot decision, scheduling, dialog,
drawer, toast, banner, hint, or feedback change so variant, recommender or rule, operator,
subject, recommended option, alternatives, criteria, basis and evidence, confidence and uncertainty, benefit, cost, risk, scope, validity point or condition,
validity window and expiry, channel or surface, effect, accept/decline/dismiss/defer/opt-out path, notification,
proof, owner, acknowledgement, and residual obligation apply from the
start. It takes its exact place after a fresh manager verdict; the
design-docs index update remains last, after a recount.
