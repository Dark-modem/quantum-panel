# Orientation process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (orientation presentation, naming,
variants, subject and current-position identity, acknowledgement,
keyboard and touch behaviour, and visual acceptance). Scope: the six
sections `dashboard`, `agents`, `topologies`, `tunnels`, `cores`, and
`benchmark`. This document governs every orientation relied on by an
operator — the governed answer, for a named operator on a named
surface or subject, to where am I, what is this, what surrounds it,
where can I go next, and how do I return — and the proof that it was
orientation rather than navigation, a breadcrumb component, a
walkthrough, tutorial, guidance, hint, onboarding, wizard, help
reference, heading, map or graph, search result, deep link, reminder,
notification, mandate, default, scheduling, or silent steering: the
orienting source or rule, the operator, the subject, the current
position, the hierarchy and path, the landmarks, neighbouring
destinations, entry and return paths, alternatives and exit, any
basis and its uncertainty, scope and limits, the point or condition
at which orientation is offered, its relevance window, version, and
expiry, the channel or surface, the effect of following, ignoring,
leaving, or opting out, completion criteria, the proof and
acknowledgement, the residual obligation, and what happens when
orientation is partial, conditional, repeated, interrupted,
superseded, stale, or never established. It is distinct from
navigation, breadcrumb, walkthrough, tutorial, guidance, hint,
suggestion, recommendation, nudge, onboarding, wizard, help, decline,
dismissal, opt-out, withdrawal, consent, permission,
acknowledgement, notification, reminder, escalation, remedy,
recovery, expiry, scheduling, and deletion: navigation moves the
operator, a breadcrumb is one path component, a walkthrough tours
stops, a tutorial teaches toward an objective, guidance sequences
task instruction, a hint explains one field or state locally,
onboarding introduces first use, a wizard collects a form in steps,
help is reference material, a heading names one region, a map or
graph shows relations, search finds candidates, a deep link arrives
at one place, a reminder re-presents an existing obligation, a
notification delivers a message, a mandate removes choice, a default
pre-selects it, scheduling creates planned work, consent grants
permission, and expiry ends a surface by time, while orientation
states current position, hierarchy, landmarks, neighbouring
destinations, and the return path without moving the operator,
changing the default, narrowing the available alternatives, raising
the price of leaving, or discharging the underlying obligation — its
exact orienting source or rule, operator, subject, current position,
hierarchy and path, landmarks, neighbouring destinations, entry and
return paths, alternatives, basis and uncertainty, scope, point or
condition, relevance limit, channel, effect of following, ignoring,
leaving, or opting out, quantifier (this one, each, both, all, or
none), completion criteria, proof, owner, acknowledgement, residual
obligation, exit, and what it does not cover. A Help, Guide,
Orientation, breadcrumb, or hint label with no orienting source,
current position, hierarchy, landmarks, neighbouring destinations,
return path, and cost of leaving it is never by itself governed
orientation, `aria-orientation` on a tablist states widget axis
rather than operator orientation, a preselected option is a default
rather than orientation, a ranked preferred option is a
recommendation, closing a dialog or pressing Cancel is decline,
cancellation, or dismissal rather than orientation, a toast timing
out is expiry, a scheduled restart or backup is scheduling, a
Waiting label is pending, silence is never consent or refusal, and a
disabled or absent control is never by itself orientation. An
operator can be oriented on one subject and choose another path,
receive orientation on one surface and not its downstream consumers,
and leave optional orientation while an existing obligation remains
fully in force; absence of an orientation statement is never proof
that the operator was oriented, lost, resolved, scheduled, or still
open unless the source, subject, scope, point, and denominator are
named. Two orientation claims derived from one click, poll, or push
are never independent claims. A private key, token, recovery code,
or secret beside the orientation result is never orientation text
and is never re-shown. It changes no surface, implements nothing,
waives no gate, and claims no sign-off. Open pull requests are
pending and receive no credit; only merged `dev` evidence counts.
Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md), [responsive
layout](responsive-layout-standard.md), [navigation shell](navigation-shell-standard.md), [keyboard and focus audit](keyboard-focus-audit.md),
[component inventory](component-inventory.md), [modal and dialog](modal-dialog-standard.md), [open design decisions](open-design-decisions.md),
and [state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Orientation presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared orientation treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Orienting source or rule, operator, subject, current position, hierarchy and path, landmarks, neighbouring destinations, entry and return paths, alternatives, basis and evidence, confidence and uncertainty, scope, limits, point or condition, relevance window and expiry, channel or surface, effect, follow/ignore/leave/opt-out path, completion criteria, notification, proof, owner, acknowledgement, residual obligation, exit, verification, and consequence semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does not own a
fix. UI/UX does not implement panel code unless a manager task
explicitly expands scope. Backend publishes the orienting source or
rule, operator, subject, current position, hierarchy and path,
landmarks, neighbouring destinations, entry and return paths,
alternatives, basis and evidence, confidence and uncertainty, scope,
limits, point or condition, relevance window and expiry, channel or
surface, effect, follow/ignore/leave/opt-out path, completion
criteria, notification, proof, owner, acknowledgement, residual
obligation, exit, and verification; UI/UX states how that orientation
is presented, named, and reached. Neither may invent the other's
half: the orientation surface never states a hierarchy, landmark,
destination, return path, urgency, or completion Backend did not
publish, and no orientation is derived from a failed fetch, a
timeout, a disabled control, a raw error string, or a guess that
silence means consent, refusal, or indifference. Credential and
server-token orientation semantics stay with DevOps; Backend
publishes the operator-facing orientation fact.

## 2. Orientation on merged `dev` today

No orientation component ships, and knowing where one is is rebuilt
per surface under competing words. Across the twenty-one panel
script, markup, and style files checked on merged `dev`,
`orientation` appears twice and both are widget axis
(`aria-orientation="vertical"` on the sidebar and drawer tablists,
`index.html:1511`, `index.html:1577`), `orient` four times in total,
`landmark` zero, `breadcrumb` six, `navigation` five,
`walkthrough`, `tutorial`, and `guidance` zero, `guide` three, the
only `guided` is an Add-agent comment (`index.html:3635`), `help`
190, `onboarding` three, `hint` 509, `suggest` 41, `recommend` 37,
the only `nudge` is a chart-comment verb (`app.js:2952`), `remind`
and `snooze` zero, `dismiss` 12, `cancel` 117, `aria-current` once,
and `forced-colors` zero. Whether a label states current position,
moves the operator, tours stops, teaches, explains locally, or is
mere help reference is carried by adjacency and local labels, and no
surface names the orienting source or rule, operator, subject,
current position, hierarchy and path, landmarks, neighbouring
destinations, entry and return paths, alternatives, basis and
evidence, confidence and uncertainty, scope, limits, point,
relevance limit, effect of leaving it, channel,
follow/ignore/leave/opt-out path, completion criteria, proof,
owner, residual obligation, and what the orientation does not cover
beside the control it stands over.
Navigation shell and breadcrumb form the clearest would-be
orientation grammar and still split position from path. The sidebar
and drawer are vertical tablists labelled Main navigation
(`index.html:1511`, `index.html:1577`) with `aria-selected` on the
current tab, while detail titles rebuild a breadcrumb per subject —
topology (`app.js:326-334`), tunnel detail (`app.js:336-341`), agent
detail (`app.js:342-347`), and core detail (`app.js:348-359`) — each
a parent link, a separator, and a current name, with separate
document-level back handlers (`app.js:13600-13607`,
`topology.js:1153-1163`). Yet no surface names the full hierarchy,
landmarks, neighbouring destinations, whether Back returns to the
list, the prior subject, or the prior scroll and focus position, or
what remains open, so current section, current subject, parent, and
return share one selected tab and one title.
Onboarding is a second grammar, first use and orientation fused.
The onboarding card offers Open Setup, Not Now, and Dismiss
(`app.js:1087-1091`), yet Not Now and the close control both write
the same `quantum_onb_done` flag (`app.js:9376-9377`), and a stored
flag hides the card on later loads (`app.js:9370-9372`). No surface
names where the operator currently is, which landmarks surround
setup, whether setup remains owed, when orientation may return, how
often, or how the operator opts out, so oriented, ignored, declined,
dismissed, and done share one boolean.
Wizard steps are a third grammar, sequence position and place fused.
Add-agent is described as one guided step that mints the code and
install command (`index.html:3635`), and the topology wizard renders
Step x of n with the panel's only `aria-current="step"`
(`topology.js:1977-1979`). Yet no surface names where that step sits
in the section hierarchy, which neighbouring destinations remain
reachable, what leaving costs, or how return restores position, so
step position, subject position, and completion share one marker.
Hint, dialog close, and toast expiry form a fourth grammar,
explanation and disappearance with no declared orientation. Hints
explain fields and states throughout the panel, the enterprise
confirm modal resolves one boolean for the negative button, close,
backdrop, and cleanup (`app.js:249-270`) with initial focus on the
danger button (`app.js:260`), and a toast is removed by Dismiss, its
life timer, or queue pressure (`app.js:52-61`). Yet no surface names
whether a hint orients the operator or merely explains a field,
whether closing leaves orientation or only removes its surface, or
where focus and position return, so oriented, left, dismissed, and
expired share one `false`, one hint, or one empty space.
`title=` appears 117 times across the checked files with no declared
rule for which orientation explanation a surface uses.

## 3. The orientation contract

- **Orientation must earn its place.** The orientation surface is
  presented only when it names a real, Backend-published orienting
  source or rule, operator, subject, current position, hierarchy and
  path, landmarks, neighbouring destinations, entry and return
  paths, alternatives, basis and evidence, confidence and
  uncertainty, scope, limits, point or condition, relevance window
  and expiry, channel or surface, effect,
  follow/ignore/leave/opt-out path, completion criteria,
  notification, orientation proof, owner, acknowledgement, residual
  obligation, exit, verifier, verification, and consequence, and a
  manager verdict records why that variant, rather than a heading,
  breadcrumb, hint, state word, error label, suggestion,
  recommendation, default, scheduling, or direct labelling, carries
  the meaning. Orientation never creates urgency, scarcity, social
  proof, a landmark, a destination, consent, or a completed
  orientation Backend did not publish, never moves the operator by
  itself, never changes a default or preselects an option, never
  substitutes for a heading, caption, or empty state, and
  operational status is never carried by orientation alone.
  Inventing the orientation dialect per section, and calling
  orientation, navigation, breadcrumb, walkthrough, tutorial,
  guidance, hint, suggestion, recommendation, nudge, onboarding,
  wizard, help, default, mandate, decline, dismissal, scheduling,
  pending, expiry, and silence the same orientation without declared
  semantics, are forbidden. Dark patterns are forbidden:
  confirm-shaming, false urgency or scarcity, invented social
  proof, hidden or unequal alternatives, preselection, obstruction,
  nagging past the relevance limit, and making leaving costlier than
  following.
- **One family, named variants, declared semantics.** Orientation is
  exactly one of: positional orientation (current position,
  hierarchy, and path named in words beside the subject);
  landmark orientation (named landmarks and neighbouring
  destinations around the current position); return orientation
  (entry point, return path, and restored focus, scroll, and
  selection named); resumable orientation (interrupted orientation
  resumed at a named position, progress and residual obligation
  named); no-orientation (nothing is oriented, named in words rather
  than forcing a path); stale or superseded orientation (relevance
  has lapsed or newer evidence replaces it, named in words);
  partial orientation (named part oriented, remainder explicitly
  not oriented or still open); conditional orientation (position
  holds only under the named condition); repeated orientation
  (presented again only inside its relevance window, count and
  maximum named); opted-out orientation (operator has stopped this
  class, named in words and honoured); declared not orientation —
  navigation (moving), breadcrumb component, walkthrough,
  tutorial, guidance, hint, suggestion, recommendation, nudge,
  onboarding, wizard, help reference, ranking, default or
  preselection, mandate or refusal, reminder, notification,
  decline, dismissal, or scheduling; or internal handling declared
  as not orientation (pending, hold, timer expiry, queue eviction,
  re-render hiding, failure, timeout, or silence with no
  instruction). Each variant states its orienting source or rule,
  operator, subject, current position, hierarchy and path,
  landmarks, neighbouring destinations, entry and return paths,
  alternatives, basis and evidence, confidence and uncertainty,
  scope, limits, point or condition, expiry, effect of following,
  ignoring, leaving, or opting out, channel,
  follow/ignore/leave/opt-out path, completion criteria,
  notification, proof, owner, acknowledgement, residual obligation,
  exit, and verification in the same declaration and is never a
  second badge, toast, or bare dash in orientation clothing.
- **Orientation never shrinks silently.** Orientation about one
  subject never by itself discharges the wider question: every
  orientation names what position was oriented, which landmarks,
  destinations, and alternatives remain open now, what leaving it
  costs (nothing, unless Backend publishes otherwise), and who
  still owes any residual obligation, partial orientation is named
  partial in words, and a downstream acknowledgement never
  discharges an upstream residual obligation early. Orientation
  wider than the declared scope, presented past its expiry, or
  naming a landmark outside the published limit is exceeded or
  still open, named in words, and never silently clamped, extended,
  or repeated.
- **Oriented, partially oriented, and not oriented are three
  facts.** Oriented names a named orienting source or rule
  transparently stating current position, hierarchy, landmarks,
  neighbouring destinations, and return path for the named subject
  inside its scope, limits, and point, with alternatives and
  leaving still available; partially oriented names the part
  oriented and the part explicitly not oriented or still open; and
  not oriented names navigation, a breadcrumb alone, a walkthrough,
  tutorial, guidance, hint, suggestion, recommendation, nudge,
  onboarding, wizard, help, mandate, default, reminder,
  notification, decline, dismissal, expiry, scheduling, pending, or
  a thing never presented. Conditionally oriented, repeatedly
  oriented, interrupted, resumed, left, opted out, superseded,
  undetermined, unreported, replaced, and not applicable are
  further distinct facts. Each is named in words and never collapsed
  into one badge, toast, dash, disabled control, or error signal.
  An oriented thing is never merely hidden, preselected, required,
  resolved, or absent, consent or refusal is never inferred from
  silence, a timeout, or a vanished surface alone, and an oriented
  operator is never the owner by adjacency.
- **Source and point are stated in words, never silent
  orientation.** Every surface names its orienting source or rule,
  operator, subject, current position, hierarchy and path,
  landmarks, neighbouring destinations, entry and return paths,
  alternatives, basis and evidence, confidence and uncertainty,
  scope and limits, the point or condition, the relevance window
  and expiry, the effect of following, ignoring, leaving, or
  opting out, the follow/ignore/leave/opt-out path, completion
  criteria, the notification, the orientation proof, the owner, the
  acknowledgement, the residual obligation, the verifier, the
  presentation time, and what the orientation does not cover beside
  the control, in FA and EN. Latin technical values, times, and
  dates sit in `<bdi>`; counts, durations, and identifiers are
  never mirrored or reordered, and FA Jalali and EN Gregorian dates
  are never interchanged silently. Orientation that cannot name its
  source or rule, current position, landmarks, alternatives, and
  cost of leaving it is not presented as orientation.
- **Position, relevance, and opt-out are explicit.** Current
  position, hierarchy, evidence, condition, and relevance are
  different promises and are never interchanged: the surface states
  the subject, current position, each landmark and why it matters,
  neighbouring destinations, any basis offered and its uncertainty,
  which alternatives remain, what would withdraw the orientation,
  what following, ignoring, and leaving each cost, how long it
  stays valid, what completes orientation, and how the operator
  leaves, defers, or opts out of the class. Leaving orientation is
  costless unless Backend publishes a real consequence in words; a
  stored flag never converts leaving into completion or consent;
  and orientation is never presented as the decision itself.
- **Scheduling, pending, and expiry are not orientation.** A
  scheduled restart or backup, a pending or Waiting label, a
  preselected default, timer expiry, queue eviction, re-render
  hiding, navigation away, and loss of focus happen without
  transparent orientation and are named as such, never as oriented
  or acknowledged. An error or action prompt that must be seen
  follows the feedback standard and is not oriented into silence;
  where orientation is allowed, every alternative remains reachable
  by a named path of equal dignity.
- **Leaving and opting out survive the orientation.** Follow,
  ignore, leave, defer, and opt-out paths are named before commit,
  remain reachable by keyboard, and carry equal dignity; none is
  hidden, shamed, or made costlier than following. Focus after any
  choice lands on the invoking control or a named successor, never
  on the document body by accident, and the result, including any
  relevance or opt-out state, is announced in words.
- **Landmarks, current position, and non-interference.** Every
  landmark names its element or region in words, why it is shown,
  what the operator should notice, and what action, if any, is
  expected; current position is stated in words and by
  `aria-current` or `aria-selected` as appropriate, never by colour,
  position, icon, or separator alone, and a spotlight, dimmed
  backdrop, arrow, or coach mark never traps focus outside the
  declared orientation controls, never blocks the underlying task
  beyond the declared modal behaviour, and never activates, edits,
  submits, or deletes a landmark on the operator's behalf. A
  missing, hidden, moved, or re-rendered landmark or subject pauses
  or ends the orientation in words with a named resume or exit
  path, never silently substitutes an unrelated place or claims the
  surface was oriented. Back and return restore the named prior
  position, focus, scroll, and selection, or state in words what
  could not be restored.
- **Keyboard, touch, direction, and forced-colors.** Orientation
  controls are reachable and operable by keyboard, Escape behaviour
  is declared per variant and never silently follows, ignores, or
  decides the subject, and touch targets keep the 32px floor and
  44px preferred size. Visual, DOM, tab, and assistive order agree
  in FA/RTL and EN/LTR, with the point beside the current position
  in both directions and hierarchy separators that do not reverse
  parent and child silently. In forced-colors, operator, subject,
  and current-position identity and state survive in system colours
  and words; under reduced-motion, orientation still happens
  without moving content or implying a decision that did not
  happen.

## 4. Proposal gate

Every orientation change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why a heading,
breadcrumb, hint, state word, error label, suggestion,
recommendation, default, scheduling, or direct labelling cannot
carry the meaning as well; the orienting source or rule, operator,
subject, current position, hierarchy and path, landmarks,
neighbouring destinations, entry and return paths, alternatives,
basis and evidence, confidence and uncertainty, scope, limits,
point or condition, relevance window and expiry, effect, channel,
follow/ignore/leave/opt-out path, completion criteria,
notification, proof, owner, acknowledgement, residual obligation,
exit, verification anchor, and consequence semantics as published by
Backend, including what happens on silence, leaving, failure,
compromise, loss, expiry, replacement, partial or conditional
orientation, interrupted, left, or opted-out orientation, and
escalation and when the orientation takes effect; the variant and
its control pattern and oriented/partially-oriented/not-oriented
standard; the surfaces and sections affected; the orienting source
or rule, operator, subject, current position, point, scope, and
call-site denominator counted on merged `dev` before the change,
script-injected markup included; orientation wording in FA and EN;
truncation, wrap, and scroll behaviour; direction behaviour in
FA/RTL and EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the exact
merge commit to revert. A record missing any field is returned, not
accepted. Repurposing orientation to fake a decision, hide a
still-open thing, widen the orientation silently, exceed the
relevance limit, preselect an option, shame or obstruct leaving it,
shrink the residual obligation silently, or carry state is
forbidden. No data, threshold, point, or effect is invented here; a
still-open claim stays unbuilt. An assessment without a manager
verdict changes nothing and receives no credit; a pending pull
request never moves a tally.

## 5. Orientation verification, every change

Orientation is per subject and point, never per prompt in isolation,
in FA and EN, light and dark.
- Every orientation answer actually takes effect with its declared
  variant and semantics: the declared orienting source or rule,
  operator, subject, current position, hierarchy and path,
  landmarks, neighbouring destinations, entry and return paths,
  alternatives, basis and evidence, confidence and uncertainty,
  scope, limits, point or condition, relevance window and expiry,
  effect, channel, follow/ignore/leave/opt-out path, completion
  criteria, notification, proof, owner, acknowledgement, residual
  obligation, and verification are present at that call site,
  verified in the rendered layout, not assumed from the control
  name.
- The result is announced with its orienting source or rule,
  subject, current position, landmarks, and point; oriented,
  partially oriented, and not oriented read in words, and empty,
  loading, and failed states are named, never an unpresented thing
  dressed as oriented or an expired toast dressed as orientation, a
  bare dash, a hidden hint, or a silently swallowed read.
- A destructive act on the orientation is provably stated before
  commit with focus on Cancel, including the downstream residual
  obligation, and a still-open thing provably names its standing
  and point beside the control.
- Visual, DOM, tab, and assistive order agree in both directions;
  the value and its words stay together, orientation order stays
  subject to operator to current position to landmark, and no
  oriented/open, operator/subject, parent/child, or scope/elapsed
  pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no orienting source or rule,
  operator, subject, current position, hierarchy, landmark, scope,
  point, evidence, consequence, or action is hidden, clipped, or
  pushed into page horizontal scroll, and actions keep the 32/44
  floors.
- Operator, subject, and current position read from words beside
  the orientation; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; orientation controls are
  reachable by keyboard with effect and point announced, Escape and
  close do not silently complete, ignore, opt out, or decide the
  subject, a destructive edit confirms with focus on Cancel, and
  the orientation change never strands focus or removes its value.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion, orientation
  transitions still without moving content.
A surface that cannot be verified is recorded as unverified with its
owner and next step, never rounded up to a pass. Green CI alone is
never orientation acceptance, and code reading alone never passes an
effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the denominator counted on merged `dev`, script literals and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the variant, control pattern, and state standard before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared orientation treatment and the pilot surface in one pull request per subject branch, titled with name and role; Frontend #2 adopts in its own sections. Variant, semantics, effect, and parity change together, never the surface now and parity later.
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
  of 62 keys are wired today. Orientation state and empty text follow the
  same standard; no orientation word is baked into markup in one language
  only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer shell
  and the agent-detail connection; UI/UX owns text and acceptance; QA
  verifies; Frontend #2 owns drawer connection only in its own sections.
  The orientation surface inside that drawer follows this process, and
  closing the drawer returns focus to the invoking action. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm`
  initial focus on the danger button (`app.js:260`) and the shadowed
  `setBtnLoading` (`app.js:117` versus `1542`) with dead `aria-busy`
  block acceptance in every section until closed with merged evidence.
  No orientation change waives either gate; a destructive orientation action
  still confirms with focus on Cancel, and a busy action still announces
  busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale threshold or point is invented; D3/D12/Q1
  require Backend/QA evidence, so no orientation surface labels a thing
  oriented, urgent, scarce, or socially proven from an invented
  presentation-point comparison, and no bulk-orientation pattern is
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
orientation score. The orientation change names the single denominator it
moves; moving a tally requires merged evidence re-measured on that
denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2 one
family with named variants and semantics only, C3 operator and
current-position identity in words, C4 orienting source or rule,
operator, subject, current position, hierarchy and path, landmarks,
neighbouring destinations, entry and return paths, alternatives,
basis and evidence, confidence and uncertainty, scope, point or
condition, relevance window and expiry, effect, channel,
follow/ignore/leave/opt-out path, completion criteria,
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
pass; family and semantics, operator and current-position identity,
orienting source or rule, operator, subject, current position,
hierarchy and path, landmarks, neighbouring destinations, entry and
return paths, alternatives, basis and evidence, confidence and
uncertainty, scope, point or condition, relevance window and expiry,
effect, channel, follow/ignore/leave/opt-out path, completion
criteria, notification, proof, owner, acknowledgement and named
states, direction, and keyboard/touch/RTL/forced-colors are partial
because navigation shell and breadcrumb, onboarding, wizard steps,
and hint, dialog close, and toast expiry read in words while
orienting source or rule, operator, subject, current position,
hierarchy, landmarks, neighbouring destinations, return path,
alternatives, basis and evidence, scope, point, relevance limit,
effect of leaving it, channel, follow/ignore/leave/opt-out path,
completion criteria, notification, proof, owner, acknowledgement,
and residual obligation never appear together, with unknown,
loading, and failed collapsed into absences and no forced-colors
layer, while both P0 gates and screenshot evidence fail in every
section. Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| ORN1 | Manager verdict adopting this orientation process | Manager, UI/UX |
| ORN2 | One orientation family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| ORN3 | Orienting source or rule, operator, subject, current position, hierarchy and path, landmarks, neighbouring destinations, entry and return paths, alternatives, basis and evidence, confidence and uncertainty, scope, limits, point or condition, relevance window and expiry, channel or surface, effect, follow/ignore/leave/opt-out path, completion criteria, notification, proof, owner, acknowledgement, residual obligation, exit, verification, and consequence declared for every variant, FA and EN | Frontend #1, Backend |
| ORN4 | Operator, subject, and current position in words beside the subject, never silent orientation or a collapsed Not Now label | Frontend #1, QA |
| ORN5 | Unknown, loading, and failed orientation states named, decision recorded or not | Frontend #2, Backend |
| ORN6 | Direction parity visual/DOM/tab/assistive, subject-to-operator-to-current-position-to-landmark order both directions | Frontend #2, UI/UX |
| ORN7 | One control pattern per variant, consequence and exit before commit, focus survival | Frontend #1, QA |
| ORN8 | Orientation state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| ORN9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| ORN10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next navigation, breadcrumb, orientation,
walkthrough, tutorial, guidance, hint, suggestion, recommendation,
default, wizard, onboarding, help, autopilot decision, scheduling,
dialog, drawer, toast, banner, or feedback change so variant,
orienting source or rule, operator, subject, current position,
hierarchy and path, landmarks, neighbouring destinations, entry and
return paths, alternatives, basis and evidence, confidence and
uncertainty, scope, point or condition, relevance window and
expiry, channel or surface, effect, follow/ignore/leave/opt-out
path, completion criteria, notification, proof, owner,
acknowledgement, and residual obligation apply from the start. It
takes its exact place after a fresh manager verdict; the
design-docs index update remains last, after a recount.
