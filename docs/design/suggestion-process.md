# Suggestion process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (suggestion presentation, naming, variants,
subject and suggested-option identity, acknowledgement, keyboard and touch
behaviour, and visual acceptance). Scope: the six sections `dashboard`,
`agents`, `topologies`, `tunnels`, `cores`, and `benchmark`. This
document governs every suggestion relied on by an operator — a named suggester or rule floating a named
option for a named operator to consider on a named subject, while
alternatives and doing nothing remain genuinely available, and the
proof that it was a suggestion rather than a mandate, default change,
nudge, recommendation presented as a preferred-option claim, or idea presented as fact, reminder, notification, snooze,
deferral, decline, dismissal, expiry, scheduling, or silent steering:
the suggester or rule, the operator, the subject and exact suggested
option, the alternatives including doing nothing, any basis offered, the possible
benefit, cost, and risk, the scope and limits, the relevance point
or condition, the relevance window and expiry, the channel or
surface, the effect of accepting, ignoring, declining, or opting out,
the proof and acknowledgement, the residual obligation, and what
happens when a suggestion is partial, conditional, repeated, missed,
superseded, or never established. It is distinct from
decline, rejection, refusal, cancellation, dismissal, opt-out,
withdrawal, consent, permission, acknowledgement, notification,
escalation, de-escalation, remedy, recovery, expiry, scheduling, and
deletion: a mandate or refusal removes choice, a default silently
pre-selects it, a nudge makes an option salient, a recommendation asserts a preferred option on criteria, and a suggestion merely floats an option for consideration without that claim, a reminder re-presents an existing obligation, a
notification merely delivers a message, snooze silences a reminder
until a re-alert point, deferral postpones a decision to a return
point, decline is deliberately not accepting, dismissal removes a
surface, scheduling creates planned work, consent grants permission,
and expiry ends a surface by time, while a suggestion puts one named option on the table without asserting it is preferred, best, ranked, or evidence-settled, without changing the default, the
available alternatives, the price of ignoring it, or the underlying
obligation — its exact suggester or rule, operator, subject, suggested
option, alternatives, any basis offered and its uncertainty, possible benefit, cost, risk, scope,
relevance point or condition, relevance limit, channel, effect of
accepting, ignoring, declining, or opting out, quantifier (this one,
each, both, all, or none), proof, owner, acknowledgement, residual
obligation, exit, and what it does not cover. A Suggested, Suggested, or
Default label with no suggester, alternatives, and cost of ignoring it is
never by itself a governed suggestion, a preselected option is a default
rather than a suggestion, a ranked preferred option is a recommendation, closing a dialog or pressing Cancel is decline,
cancellation, or dismissal rather than suggestion, a toast timing out is
expiry, a scheduled restart or backup is scheduling, a Waiting label
is pending, silence is never consent or refusal, and a disabled or
absent control is never by itself a suggestion. An operator can be offered a suggestion
toward one action and choose another, receive a suggestion on one subject and not
its downstream consumers, and ignore an optional prompt while an
existing obligation remains fully in force; absence of a suggestion
statement is never proof that the action was accepted, declined,
resolved, scheduled, or still open unless the suggester, subject, scope,
relevance point, and denominator are named. Two suggestion claims derived from one click, poll,
or push are never independent claims. A private key, token, recovery
code, or secret beside the suggestion result is never suggestion text and is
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
| Suggestion presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared suggestion treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Suggester or rule, operator, subject, suggested option, alternatives, criteria, basis and evidence, confidence and uncertainty, benefit, cost, risk, scope, limits, relevance point or condition, relevance window and expiry, channel or surface, effect, accept/decline/dismiss/defer/opt-out path, notification, proof, owner, acknowledgement, residual obligation, exit, verification, and consequence semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does not own a
fix. UI/UX does not implement panel code unless a manager task
explicitly expands scope. Backend publishes the suggester or rule, operator, subject, suggested
option, alternatives, criteria, basis and evidence, confidence and uncertainty, benefit, cost, risk, scope,
limits, relevance point or condition, relevance window and expiry, channel or surface, effect, accept/decline/dismiss/defer/opt-out path, notification, proof,
owner, acknowledgement, residual obligation, exit, and verification;
UI/UX states how that suggestion is presented, named, and reached. Neither
may invent the other's half: the suggestion surface never states a benefit,
risk, urgency, social proof, scarcity, or suggested option Backend did
not publish, and no suggestion is derived from a failed fetch, a timeout, a
disabled control, a raw error string, or a guess that silence means
consent, refusal, or indifference. Credential and server-token suggestion semantics
stay with DevOps; Backend publishes the operator-facing suggestion fact.

## 2. Suggestion on merged `dev` today

No suggestion component ships, and options floated for consideration are rebuilt per surface under competing words. Across the twenty-one
panel script, markup, and style files checked on merged `dev`, the
only `nudge` is a chart-comment verb (`app.js:2952`), while
`recommend` appears 37 times, `suggest` 41, `hint` 509, `optional`
56, `default` 260, `remind` and `snooze` zero, `dismiss` 12, `cancel`
117, and `forced-colors` zero. Whether a label is transparent
suggestion, a ranked recommendation, a preselected default, a
required repair, or mere explanatory hint is carried by adjacency and
local labels, and no surface names the suggester or rule, operator,
subject, suggested option, alternatives, criteria, basis and evidence, confidence and uncertainty, benefit,
cost, risk, scope, relevance point, relevance limit, effect of
ignoring it, channel, accept/decline/dismiss/defer/opt-out path, proof,
owner, residual obligation, and what the suggestion does not cover beside
the control it stands over.
Suggested, Recommended, and Default labels are the clearest would-be suggestion grammar
and still hide their basis. Auto dial and Auto Pool are labelled
recommended (`app.js:874`, `app.js:907`), Matrix is called both
default and recommended (`app.js:12742-12743`, `wizard.js:313`,
`wizard.js:327`), yet no surface names why, what evidence would change
the advice, which alternatives remain equally available, or what
ignoring the label costs, so a floated suggestion, a ranked recommendation, and preselection share one badge.
Suggested best and suggested fix form a second grammar, evidence and
action fused. The ctunnel board promises the best method suggested at
the end (`app.js:707`), diagnosis renders a suggested fix beside an
Apply fix button (`app.js:8491-8495`), and board code distinguishes a
suggestion from passive historical measurements (`app.js:10354-10366`)
before marking one method Recommended by the board (`app.js:10445`).
Yet no surface names the operator, the alternatives not suggested,
the benefit, cost, and risk of applying, the relevance limit, or the
opt-out, so a measured recommendation, an optional suggestion, and a
required repair share one primary button.
Onboarding Not Now is a third grammar, an optional prompt whose exit
is indistinguishable from completion. The onboarding card offers Open
Setup, Not Now, and Dismiss (`app.js:1087-1091`), yet Not Now and the
close control both write the same `quantum_onb_done` flag
(`app.js:9376-9377`), and a stored flag hides the card on later loads
(`app.js:9370-9372`). No surface names whether setup remains owed,
when the suggestion may return, how often, or how the operator opts
out, so ignored, declined, dismissed, and done share one boolean.
Hint, dialog close, and toast expiry form a fourth grammar,
explanation and disappearance with no declared suggestion. Hints
explain fields and states throughout the panel, the enterprise
confirm modal resolves one boolean for the negative button, close,
backdrop, and cleanup (`app.js:249-270`) with initial focus on the
danger button (`app.js:260`), and a toast is removed by Dismiss, its
life timer, or queue pressure (`app.js:52-61`). Yet no surface names
whether a hint suggests an action or merely explains it, whether
closing declines the suggestion or only removes its surface, or what
remains open, so suggested, declined, dismissed, and expired share one
`false`, one hint, or one empty space.
`title=` appears 117 times across the checked files with no declared
rule for which suggestion explanation a surface uses.

## 3. The suggestion contract

- **Suggestion must earn its place.** The suggestion surface is presented
  only when it names a real, Backend-published suggester or rule, operator,
  subject, suggested option, alternatives, criteria, basis and evidence, confidence and uncertainty, benefit,
  cost, risk, scope, limits, relevance point or condition,
  relevance window and expiry, channel or surface, effect, accept/decline/dismiss/defer/opt-out path, notification,
  suggestion proof, owner, acknowledgement, residual obligation, exit,
  verifier, verification, and consequence, and a manager verdict records
  why that variant, rather than a state word, an error label, a factual
  suggestion, a default, scheduling, or direct labelling, carries
  the meaning. A suggestion never creates urgency, scarcity, social proof,
  benefit, risk, consent, or an accepted or resolved subject Backend
  did not publish, never changes a default or preselects an option,
  never substitutes for a heading, caption, or empty state, and
  operational status is never carried by the suggestion alone. Inventing the
  suggestion dialect per section, and calling suggestion, recommendation, nudge,
  default, mandate, decline, dismissal, scheduling, pending, expiry,
  and silence the same suggestion without declared semantics, are forbidden.
  Dark patterns are forbidden: confirm-shaming, false urgency or
  scarcity, invented social proof, hidden or unequal alternatives,
  preselection, obstruction, nagging past the relevance limit, and
  making ignoring costlier than accepting.
- **One family, named variants, declared semantics.** Suggestion is
  exactly one of: open suggestion (one option floated for consideration, alternatives and doing nothing equally available, no preferred-option claim);
  default-adjacent suggestion (the suggested option is named beside
  an unchanged, explicitly named default, never preselected or highlighted as preferred);
  basis-offered suggestion (any basis is named as a reason to consider, with uncertainty, never as ranking evidence);
  no-suggestion (nothing is floated, named in words rather than forcing an option);
  stale or superseded suggestion (relevance has lapsed or newer evidence replaces it, named in words); partial suggestion (named part advised,
  remainder explicitly not advised or still open); conditional
  suggestion (advice holds only under the named condition);
  repeated suggestion (presented again only inside its relevance window, count and maximum named); opted-out suggestion (operator has stopped this class,
  named in words and honoured); declared not suggestion — nudge (salience steering toward an action), recommendation (preferred option on criteria), ranking, default or
  preselection, mandate or refusal, reminder, notification, decline,
  dismissal, or scheduling; or internal handling declared as not
  suggestion (hint, pending, hold, timer expiry, queue eviction, re-render
  hiding, failure, timeout, or silence with no advice). Each
  variant states its suggester or rule, operator, subject, suggested
  action, alternatives, criteria, basis and evidence, confidence and uncertainty, benefit, cost, risk,
  scope, limits, relevance point or condition, expiry,
  effect of accepting, ignoring, declining, or opting out, channel,
  accept/decline/dismiss/defer/opt-out path, notification, proof, owner,
  acknowledgement, residual obligation, exit, and verification in the
  same declaration and is never a second badge, toast, or bare dash in
  suggestion clothing.
- **Suggestion never shrinks silently.** A suggestion about one subject never
  by itself discharges the wider question: every suggestion names what action was
  advised, which alternatives remain open now, what ignoring it
  costs (nothing, unless Backend publishes otherwise), and who still
  owes any residual obligation, a partial suggestion is named partial in
  words, and a downstream acknowledgement never discharges an upstream
  residual obligation early. A suggestion wider than the declared scope,
  presented past its expiry, or suggesting an action
  outside the published limit is exceeded or still open, named in
  words, and never silently clamped, extended, or repeated.
- **Suggested, partially suggested, and not suggested are three facts.**
  Suggested names a named suggester or rule transparently advising the
  named option floated for consideration on the named subject inside its scope, limits,
  and relevance point, with alternatives and doing nothing still
  available; partially suggested names the part advised and the part
  explicitly not advised or still open; and not suggested names a
  mandate, default, nudge, recommendation, reminder, notification,
  decline, dismissal, expiry, scheduling, pending, or a thing never
  presented. Conditionally suggested, repeatedly suggested, ignored,
  declined, opted out, superseded, undetermined, unreported, replaced,
  and not applicable are further distinct facts.
  Each is named in words and never collapsed into one badge, toast, dash,
  disabled control, or error signal. A suggested thing is never merely
  hidden, preselected, required, resolved, or absent, consent or
  refusal is never inferred from silence, a timeout, or a vanished
  surface alone, and a suggested operator is never the owner by adjacency.
- **Suggester and relevance point are stated in words, never a silent
  suggestion.** Every surface names its suggester or rule, operator, subject, suggested
  action, alternatives, criteria, basis and evidence, confidence and uncertainty, benefit, cost, risk, scope
  and limits, the relevance point or condition, the relevance window
  and expiry, the effect of accepting, ignoring, declining, or
  opting out, the accept/decline/dismiss/defer/opt-out path, the notification, the suggestion
  proof, the owner, the acknowledgement, the residual obligation, the
  verifier, the presentation time, and what the suggestion does not cover
  beside the control, in FA and EN. Latin technical values, times, and
  dates sit in `<bdi>`; counts, durations, and identifiers are never
  mirrored or reordered, and FA Jalali and EN Gregorian dates are never
  interchanged silently. A suggestion that cannot name its suggester or rule, basis, alternatives, and
  cost of ignoring it is not presented as a suggestion.
- **Choice, relevance, and opt-out are explicit.** Ranking, evidence,
  condition, and relevance are different promises and are never
  interchanged: the surface states that the option is merely floated for consideration, any basis offered and its uncertainty, that no option is asserted preferred or ranked, which alternatives remain, and what would withdraw the suggestion, what
  the alternatives are, what accepting and ignoring each cost, how long it stays valid, and how the operator declines, defers, or opts
  out of the class. Ignoring a suggestion is costless unless Backend
  publishes a real consequence in words; a stored flag never converts
  ignoring into completion or consent; and a suggestion is never presented
  as the decision itself.
- **Scheduling, pending, and expiry are not suggestion.** A scheduled
  restart or backup, a pending or Waiting label, a preselected
  default, timer expiry, queue eviction, re-render hiding, navigation
  away, and loss of focus happen without transparent advice
  and are named as such, never as suggested or acknowledged. An error or
  action prompt that must be seen follows the feedback standard and is
  not advised into silence; where a suggestion is allowed, every alternative
  remains reachable by a named path of equal dignity.
- **Ignoring and opting out survive the suggestion.** Accept, decline,
  dismiss, defer, and opt-out paths are named before commit, remain
  reachable by keyboard, and carry equal dignity; none is hidden,
  shamed, or made costlier than accepting. Focus after any choice lands
  on the invoking control or a named successor, never on the document
  body by accident, and the result, including any relevance or opt-out
  state, is announced in words.
- **Keyboard, touch, direction, and forced-colors.** Suggestion controls
  are reachable and operable by keyboard, Escape behaviour is declared
  per variant and never silently accepts, declines, or decides the subject, and
  touch targets keep the 32px floor and 44px preferred size. Visual,
  DOM, tab, and assistive order agree in FA/RTL and EN/LTR, with the
  relevance point beside the suggested option in both directions. In
  forced-colors, operator, subject, and suggested-option identity and state
  survive in system colours and words; under reduced-motion, suggestion
  still happens without moving content or implying a decision that did
  not happen.

## 4. Proposal gate

Every suggestion change is one record naming: the change class (add, re-
variant, re-word, restyle, remove); why a state word, an error label, a ranked recommendation, a nudge, a default,
scheduling, or direct labelling cannot carry the meaning as well; the
suggester or rule, operator, subject, suggested option, alternatives, criteria, basis and evidence, confidence and uncertainty, benefit, cost, risk, scope, limits, relevance point
or condition, relevance window and expiry, effect, channel, accept/decline/dismiss/defer/opt-out path,
notification, proof, owner, acknowledgement, residual obligation, exit,
verification anchor, and consequence semantics as published by Backend,
including what happens on silence, decline, failure, compromise, loss,
expiry, replacement, partial or conditional suggestion, an ignored, declined, or opted-out suggestion, and escalation and when the suggestion takes effect; the variant and
its control pattern and suggested/partially-suggested/not-suggested
standard; the surfaces and sections affected; the suggester or rule, operator, subject, suggested option, alternatives,
relevance point, scope, and call-site denominator counted on merged `dev` before
the change, script-injected markup included; suggestion wording in FA and
EN; truncation, wrap, and scroll behaviour; direction behaviour in
FA/RTL and EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the exact merge
commit to revert. A record missing any field is returned, not accepted.
Repurposing suggestion to fake a decision, hide a still-open thing, widen
the suggestion silently, exceed the relevance limit, preselect an option,
shame or obstruct ignoring it, shrink the residual obligation
silently, or carry state is forbidden. No data,
threshold, relevance point, or effect is invented here; a still-open claim
stays unbuilt. An assessment without a manager verdict changes nothing
and receives no credit; a pending pull request never moves a tally.

## 5. Suggestion verification, every change

Suggestion is per subject and relevance point, never per prompt in isolation,
in FA and EN, light and dark.
- Every suggestion answer actually takes effect with its declared variant
and semantics: the declared suggester or rule, operator, subject, suggested option, alternatives,
criteria, basis and evidence, confidence and uncertainty, benefit, cost, risk, scope, limits, relevance point or condition, relevance window and expiry,
effect, channel, accept/decline/dismiss/defer/opt-out path, notification, proof, owner,
acknowledgement, residual obligation, and verification are present at
that call site, verified in the rendered layout, not assumed from the
control name. - The result is announced with its suggester or rule, subject, suggested option,
alternatives, and relevance point; suggested, partially suggested, and not
suggested read in words, and empty, loading, and failed states are named,
never an unpresented thing dressed as suggested or an expired toast
dressed as advice, a bare dash, a hidden hint, or a silently
swallowed read. - A destructive act on the suggestion is provably stated
before commit with focus on Cancel, including the downstream residual
obligation, and a still-open thing provably names its standing and
relevance point beside the control. - Visual, DOM, tab, and assistive order
agree in both directions; the value and its words stay together, suggestion
order stays subject to operator to suggested option, and no suggested/open,
operator/subject, or scope/elapsed pair is silently reversed. - At
1440/1024/768/375 and 200% zoom, no suggester or rule, operator, subject, suggested option,
scope, relevance point, evidence, consequence, or action is hidden,
clipped, or pushed into page horizontal scroll, and actions keep the
32/44 floors. - Operator, subject, and suggested option read from words beside
the suggestion; removing colour and badge styling loses no information. -
Focus survives update and re-render; suggestion controls are reachable by
keyboard with effect and relevance point announced, Escape and close do not
silently accept, decline, opt out, or decide the subject, a destructive edit confirms with
focus on Cancel, and the suggestion change never strands focus or removes
its value. - In forced-colors, no identity or state signal was secretly
carried by colour or tint; under reduced-motion, suggestion transitions
still without moving content.
A surface that cannot be verified is recorded as unverified with its
owner and next step, never rounded up to a pass. Green CI alone is never
suggestion acceptance, and code reading alone never passes an effect or
wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the denominator counted on merged `dev`, script literals and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the variant, control pattern, and state standard before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared suggestion treatment and the pilot surface in one pull request per task branch, titled with name and role; Frontend #2 adopts in its own sections. Variant, semantics, effect, and parity change together, never the surface now and parity later.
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
  of 62 keys are wired today. Suggestion state and empty text follow the
  same standard; no suggestion word is baked into markup in one language
  only. - **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer shell
  and the agent-detail connection; UI/UX owns text and acceptance; QA
  verifies; Frontend #2 owns drawer connection only in its own sections.
  The suggestion surface inside that drawer follows this process, and
  closing the drawer returns focus to the invoking action. This is a
  decision, not an implementation claim. - **P0 gates.** `entConfirm`
  initial focus on the danger button (`app.js:260`) and the shadowed
  `setBtnLoading` (`app.js:117` versus `1542`) with dead `aria-busy`
  block acceptance in every section until closed with merged evidence.
  No suggestion change waives either gate; a destructive suggestion action
  still confirms with focus on Cancel, and a busy action still announces
  busy. - D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale threshold or relevance point is invented; D3/D12/Q1
  require Backend/QA evidence, so no suggestion surface labels a thing
  suggested, urgent, scarce, or socially proven from an invented presentation-point comparison,
  and no bulk-suggestion pattern is introduced under D1.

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
suggestion score. The suggestion change names the single denominator it
moves; moving a tally requires merged evidence re-measured on that
denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2 one
family with named variants and semantics only, C3 operator and suggested-option
identity in words, C4 suggester or rule, operator, subject, suggested option, alternatives, criteria, basis and evidence, confidence and uncertainty, benefit, cost, risk, scope, relevance point or condition, relevance window and expiry, effect, channel,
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
pass; family and semantics, operator and suggested-option identity, suggester or rule, operator,
subject, suggested option, alternatives, criteria, basis and evidence, confidence and uncertainty, benefit, cost, risk, scope, relevance point or condition,
relevance window and expiry, channel or surface, effect, accept/decline/dismiss/defer/opt-out path, notification,
proof, owner, acknowledgement and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because Suggested and
Default labels, suggested best and suggested fix, onboarding Not Now,
and hint, dialog close, and toast expiry read in words while suggester or
rule, operator, subject, suggested option, alternatives, basis and
evidence, benefit, cost, risk, scope, relevance point, relevance
limit, effect of ignoring it, channel, accept/decline/dismiss/defer/opt-out
path, notification, proof, owner, acknowledgement, and residual
obligation never appear together, with unknown, loading, and
failed collapsed into absences and no forced-colors layer, while both P0
gates and screenshot evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| SGT1 | Manager verdict adopting this suggestion process | Manager, UI/UX |
| SGT2 | One suggestion family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| SGT3 | Suggester or rule, operator, subject, suggested option, alternatives, criteria, basis and evidence, confidence and uncertainty, benefit, cost, risk, scope, limits, relevance point or condition, relevance window and expiry, channel or surface, effect, accept/decline/dismiss/defer/opt-out path, notification, proof, owner, acknowledgement, residual obligation, exit, verification, and consequence declared for every variant, FA and EN | Frontend #1, Backend |
| SGT4 | Operator, subject, and suggested option in words beside the subject, never a silent suggestion or collapsed Not Now label | Frontend #1, QA |
| SGT5 | Unknown, loading, and failed suggestion states named, decision recorded or not | Frontend #2, Backend |
| SGT6 | Direction parity visual/DOM/tab/assistive, subject-to-operator-to-suggested-option order both directions | Frontend #2, UI/UX |
| SGT7 | One control pattern per variant, consequence and exit before commit, focus survival | Frontend #1, QA |
| SGT8 | Suggestion state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| SGT9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| SGT10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be decided
before the next onboarding, suggestion, recommendation, default, hint, autopilot decision, scheduling, dialog,
drawer, toast, banner, hint, or feedback change so variant, suggester or rule, operator,
subject, suggested option, alternatives, criteria, basis and evidence, confidence and uncertainty, benefit, cost, risk, scope, relevance point or condition,
relevance window and expiry, channel or surface, effect, accept/decline/dismiss/defer/opt-out path, notification,
proof, owner, acknowledgement, and residual obligation apply from the
start. It takes its exact place after a fresh manager verdict; the
design-docs index update remains last, after a recount.
