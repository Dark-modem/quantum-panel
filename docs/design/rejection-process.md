# Rejection process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (rejection presentation,
naming, variants, subject and submitted-thing identity,
acknowledgement, keyboard and touch behaviour, and
visual acceptance).
Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`.
This document governs every rejection relied on by an
operator — a named judge judging a named submitted
thing unfit against named criteria, and the proof that
it was rejected rather than refused, declined,
cancelled, deferred, expired, or merely failed: the
judge, the submitter, the subject and exact submitted
thing, the criteria and their version, the findings or
evidence, the scope and limits, the reason given, the
effect and what remains accepted or open, any correction
or resubmission path, whether and when it may be
submitted again, who is notified, the proof and
acknowledgement, and what happens when rejection is
partial, conditional, repeated, overturned, superseded,
or never established.
It is distinct from refusal, decline, cancellation,
dismissal, deferral, opt-out, withdrawal, consent,
permission, authority, delegation, acknowledgement,
notification, escalation, de-escalation, remedy,
recovery, deterioration, expiry, and deletion: refusal
is a named authority or system not permitting a named
act, decline is an actor deliberately not accepting a
named thing not yet accepted, cancellation stops work
already accepted or in progress, dismissal removes a
surface, deferral postpones a decision, opt-out leaves
an ongoing arrangement, and consent grants permission,
while rejection governs a submitted thing judged unfit
— its exact judge, submitter, subject, submitted thing,
criteria, findings, scope, reason, effect, correction
or resubmission path, re-submission rule, notification,
quantifier (this one, each, both, all, or none), proof,
owner, acknowledgement, residual obligation, overturn,
exit, and what it does not cover.
A failed request is never by itself rejection, a timeout
is never by itself rejection, silence from a peer is
never rejection, a disabled control is never by itself
rejection, a Promise settling rejected is internal
handling rather than an operator rejection unless
Backend publishes otherwise, and an operator pressing
Cancel is decline or cancellation, never the submitted
thing being judged unfit. A judge can reject one
submitted thing and accept another, reject for one
subject and not its downstream consumers, and reject an
optional submission while an existing obligation remains
fully in force; absence of a rejection statement is
never proof that the thing was accepted, declined, or
still open unless the judge, subject, submitted thing,
criteria, scope, and decision denominator is named. Two
rejection claims derived from one click, poll, or push
are never independent claims.
A private key, token, recovery code, or secret beside
the rejection result is never rejection text and is
never re-shown. It changes no surface, implements
nothing, waives no gate, and claims no sign-off. Open
pull requests are pending and receive no credit; only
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
| Rejection presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared rejection treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Judge, submitter, subject, submitted thing, criteria, findings, scope, limits, reason, effect, correction or resubmission path, re-submission rule, notification, proof, owner, acknowledgement, residual obligation, overturn, exit, verification, and consequence semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies
and does not own a fix. UI/UX does not implement panel
code unless a manager task explicitly expands scope.
Backend publishes the judge, submitter, subject,
submitted thing, criteria, findings, scope, limits,
reason, effect, correction or resubmission path,
re-submission rule, notification, proof, owner,
acknowledgement, residual obligation, overturn, exit,
and verification; UI/UX states how that rejection is
presented, named, and reached. Neither may invent the
other's half: the rejection surface never states
rejected, partially rejected, or not rejected that
Backend did not publish, and no rejection is derived
from a failed fetch, a timeout, a disabled control, a
raw error string, or a guess that silence means unfit.
Credential and server-token rejection semantics stay
with DevOps; Backend publishes the operator-facing
rejection fact.

## 2. Rejection on merged `dev` today

No rejection component ships, and a submitted thing
judged unfit is rebuilt per surface under competing
words. Across the twenty-one panel script, markup, and
style files checked on merged `dev`, `rejection` appears
zero times, `reject` 38, `rejected` 10, `invalid` 40,
`validation` 4, `validate` 20, `unfit` zero,
`ineligible` zero, `declin` zero, `refus` 24, `dismiss`
12, `cancel` 117, `denied` 7, `not allowed` 5,
`permission` 8, and `forced-colors` zero; whether a
negative outcome is a rejection of a named submitted
thing, a refusal of a named act, an operator decline, a
cancellation, or a failed operation is carried by
adjacency and local labels, and no surface names the
judge, submitter, subject, submitted thing, criteria,
findings, scope, reason, effect, correction or
resubmission path, re-submission rule, notification,
proof, owner, residual obligation, and what the
rejection does not cover beside the control it stands
over.

Inline validation is the broadest grammar and still
only a field state. A field error sets and clears
`aria-invalid` with its description (`app.js:126`,
`129`), invalid IPv6, port, and address values are
named in toasts (`app.js:6266`, `6290`, `6295`), invalid
port range and mapping are written beside the form
(`app.js:9628`, `9636`), and an invalid version tag or
core id is named in the artifact dialog (`app.js:14133`,
`14148`, `14149`). Yet no surface names the criteria
version, what part of the submission survives, whether
the same thing may be corrected and resubmitted, or who
acknowledges the finding, so rejected, mistyped, and
merely incomplete share one red border and the operator
cannot tell a final judgement from a fixable field.

Pre-API rejection is a second grammar, carried in code
comments rather than operator words. Invalid input is
rejected inside shared join paths without any API call
(`app.js:4248`, `4388-4389`), a malformed topology
payload is rejected inline before any API call
(`topology.js:2108`), and checklists are withheld
because the endpoint would reject them per agent
(`topology.js:2445`). Yet the operator surface does not
name the judge, the criteria applied, or the findings,
so a thing rejected before submission, a thing rejected
by the server, and a thing never submitted share one
absence.

Server-error mapping is a third grammar, distinct
judgements flattened into invalid labels. Invalid agent
id, engine id, and JSON are mapped to FA sentences
(`topology.js:2518`, `2522`, `2524`), an invalid or
expired token collapses to "Invalid token"
(`app.js:4946`), and a port already used by another
tunnel is said to be rejected with picking another as
the only recourse (`index.html:2514`). Yet no surface
separates malformed from ineligible, conflicting, or
expired, names the criteria, or states what remains
accepted, so the operator is told unfit without being
told which finding or what correction would change it.

Integrity and eligibility form a fourth grammar,
rejection wearing refusal and mismatch words. A failed
checksum-manifest and signature check is said to refuse
the update (`app.js:5297`), a manual upload without its
signature is stopped in the dialog (`app.js:14150`),
applying a release can be not supported with a blocked
reason (`app.js:4835`, `5082`), and source mismatches
are counted and listed in `<bdi>` (`app.js:14330`,
`14332-14334`). These are honest signals, but they do
not name the judge, the submitted thing, the criteria,
or the residual obligation, so a rejected artifact, an
unsupported release, and a mismatched source share one
colour and the operator is blamed for a judgement they
never saw. `title=` appears 117 times across the
checked files with no declared rule for which rejection
explanation a surface uses.

## 3. The rejection contract

- **Rejection must earn its place.** The rejection
  surface is presented only when it names a real,
  Backend-published judge, submitter, subject, submitted
  thing, criteria, findings, scope, limits, reason,
  effect, correction or resubmission path, re-submission
  rule, notification, rejection proof, owner,
  acknowledgement, residual obligation, overturn, exit,
  verifier, verification, and consequence, and a manager
  verdict records why that variant, rather than a state
  word, an error label, or direct labelling, carries the
  meaning. Rejection never creates a rejected, partially
  rejected, accepted, or declined subject Backend did
  not publish, never substitutes for a heading, caption,
  or empty state, and operational status is never
  carried by the rejection alone. Inventing the rejection
  dialect per section, and calling rejection, refusal,
  decline, cancellation, dismissal, deferral, failure,
  and silence the same rejection without declared
  semantics, are forbidden.
- **One family, named variants, declared semantics.**
  Rejection is exactly one of: validation rejection
  (submitted value fails a named form or payload rule);
  eligibility rejection (submitted thing fails a named
  eligibility criterion); integrity rejection (checksum,
  signature, or provenance finding makes the submitted
  thing unfit, DevOps semantics where credential or
  server-token matter is involved); compatibility
  rejection (version, architecture, or capability finding
  makes it unfit for the named subject); completeness
  rejection (a required part is absent or malformed);
  conflict rejection (a named existing holder or
  duplicate makes this submitted thing unfit as
  submitted); quality rejection (a named measured
  criterion is not met, with no invented threshold);
  partial rejection (named part rejected, remainder
  accepted or still open); conditional rejection
  (rejection holds only under the named condition);
  repeated rejection (corrected thing submitted again
  under its re-submission rule and rejected again);
  rejection overturned (judge now accepts the thing,
  prior rejection still named); declared not rejection —
  refusal (authority does not permit a named act);
  declared not rejection — decline or cancellation
  (actor's own no); or internal handling declared as not
  rejection (failure, timeout, expiry, silence, rate
  limit, or a Promise settling rejected with no judge
  decision). Each variant states its judge, submitter,
  subject, submitted thing, criteria, findings, scope,
  limits, reason, effect, correction or resubmission
  path, re-submission rule, notification, proof, owner,
  acknowledgement, residual obligation, overturn, exit,
  and verification in the same declaration and is never
  a second badge, toast, or bare dash in rejection
  clothing.
- **Rejection never shrinks silently.** A rejection of
  one submitted thing never by itself discharges the
  wider question: every rejection names what was judged
  unfit, what remains accepted or open, and who still
  owes the remainder, a partial rejection is named
  partial in words, and a downstream acknowledgement
  never discharges an upstream residual obligation
  early. A rejection wider than the declared scope, an
  unacknowledged effect, or a thing rejected outside the
  published criteria is exceeded or still open, named in
  words, and never silently clamped to the matched part.
- **Rejected, partially rejected, and not rejected are
  three facts.** Rejected names the same judge judging
  the named submitted thing unfit inside its scope and
  limits, including every downstream consumer the effect
  reaches; partially rejected names the part judged
  unfit and the part accepted or still open; and not
  rejected names a thing accepted, refused, declined,
  cancelled, deferred, expired, or never submitted.
  Conditionally rejected, repeatedly rejected, rejection
  overturned, rejection appealed, undetermined,
  unreported, replaced, and not applicable are further
  distinct facts. Each is named in words and never
  collapsed into one badge, toast, dash, disabled
  control, or error signal. A rejected thing is never
  merely hidden, skipped, refused by an authority,
  declined by the operator, or absent, rejection is
  never inferred from silence, a timeout, or a vanished
  surface alone, and a notified party is never the owner
  by adjacency.
- **Judge and submitted thing are stated in words, never
  a silent rejection.** Every surface names its judge,
  the submitter, the subject, the submitted thing, the
  criteria, the findings, the scope and limits, the
  reason, the effect, the correction or resubmission
  path, the re-submission rule, the notification, the
  rejection proof, the owner, the acknowledgement, the
  residual obligation, the verifier, the rejection time,
  the exit, the verification, and who owns the subject
  while acknowledgement is pending, in FA and EN where
  the surface does not already name them ("this judge
  rejected this named submitted thing under these
  criteria; findings, effect and resubmission named
  beside it", "rejected for this scope; residual
  obligation and exit named beside it"), and any badge
  or toast only reinforces the word. Judge, submitter,
  subject, submitted thing, scope, effect, proof, owner,
  and acknowledgement are Backend facts and are never
  decided by a browser timer, a log regex, a cached
  fetch, or colour alone; `title` alone is never the
  criteria, and card, table, and inspector never disagree
  about the judge, submitted thing, scope, or result.
  Acting on behalf is disclosed beside the submission,
  never dressed as the submitter's own decision, and the
  result outlives its toast beside the subject, without
  ever re-showing a secret.
- **Consequence is stated before commit.** Submitting a
  thing whose rejection strands consumers, forfeits a
  recovery path, leaves a finding unremedied, revokes
  standing, or notifies another party states that fate,
  what obligation remains downstream, when the thing
  stops being submittable, what correction or later
  recourse exists, and what cannot be overturned before
  the operator commits, confirms with focus on Cancel
  where the act is destructive, and never hides fate
  behind a generic confirm; a thing that merely remains
  accepted states its standing with the same prominence,
  and no surface lets the operator discover loss from a
  later absence.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable judge, submitter, subject,
  submitted thing, scope, proof evidence, or rejection
  result is named in words and never a bare dash, a
  hidden hint, an empty status, or a silently swallowed
  fetch; a failed rejection read or write names the
  submission attempted, whether the judge's decision was
  recorded, whether the subject and its downstream
  consumers still stand and what residual obligation
  remains, and the retry or escalation, and never leaves
  an unsubmitted thing dressed as rejected or a failed
  request dressed as a decision, and a state shown before
  a fresh read is labelled with its read time. State text
  follows the single copy system in section 7.
- **One control pattern per variant.** Each variant
  declares one action pattern — correct and resubmit,
  submit part, appeal, request overturn, defer, or
  read-only declaration — with its keyboard model stated
  once; destructive and coexisting acts are never one
  unlabelled button, and the same fact is never a button
  in one surface and a silent switch in another without
  a verdict recording why. Submitting states whether
  rejection applies immediately or on restart, what it
  interrupts or leaves unchanged, what obligation
  remains, and what the correction path is or that none
  exists, before the operator commits. Escape, backdrop
  click, and close controls never silently become
  rejection.
- **Defaults and absence keep their meaning.** Rejected,
  partially rejected, conditionally rejected, repeatedly
  rejected, rejection overturned, not rejected, refused,
  declined, cancelled, deferred, undetermined, exceeded,
  exited, unreported, expired, and not applicable are
  different facts, each named in words; none is encoded
  only as 0, an empty field, a missing row, a bare dash,
  a greyed card, a vanished toast, or a default the
  browser supplies. A changed scope, criteria, effect,
  re-submission rule, or verification is never changed
  silently: the current criteria and scope and the
  criteria and scope that will apply are both named
  before saving, and an empty or invalid reason is
  rejected in words where a reason is required, never
  parsed into no judge, not-rejected, or a default
  rejection rule. Where no reason can be given, that
  absence is named rather than filled with a generic
  label.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published judge, submitter, subject,
  submitted thing, scope, and resulting state; elapsed
  submission time is named with its clock and never
  silently replaces the decision window, the rejection
  result is never shown without its judge, subject,
  submitted thing, and scope, and a secret beside the
  rejection result is never rejection text. Card, table,
  map, inspector, and event log carry the same judge,
  subject, submitted thing, scope, and result, or name
  why they differ.
- **Type and colour come from tokens only.** Rejection
  text is set from the declared token at or above the
  12px floor, selected geometry comes from spacing
  tokens, and literal sizes are retired. Rejected,
  partially rejected, undetermined, exceeded, expired,
  and exited states are never carried by accent colour,
  badge, dot, ring, greyed row, or glyph alone; the
  state reads in words.
- **Direction and values stay honest.** Visual order,
  DOM order, tab order, and assistive-technology order
  agree in FA/RTL and EN/LTR; technical subject names
  and values stay one token isolated in `<bdi>` under Q4,
  rejection words stay with them, rejection order reads
  submitted thing to judge to effect in both directions,
  and no mirroring reverses rejected and accepted, judge
  and submitter, upstream and downstream, Iran and
  foreign, or scope and elapsed submission time. Fixed
  agent order under D4 is never re-sorted by rejection.
- **Rejection keeps its identity and actions.** Each
  surface names its judge and submitted thing in words;
  rejection, fate, and result are stated beside them and
  never by colour or glyph alone, and any action inside
  or beside the rejection result is a real control
  keeping the 32px fine-pointer and 44px touch floors.
  No criteria, reason, or result is reachable only by
  hover, `title`, or a toast that has already vanished.
- **Size and rejection are declared.** The rejection
  result wraps with its surface without clipping judge,
  submitter, subject, submitted thing, scope, evidence,
  consequence, or actions at 1440/1024/768/375 and 200%
  zoom, never pushes the page into horizontal scroll,
  and a truncating history is a named variant with a
  keyboard-reachable path to the full rejection list,
  never an omitted row alone. In forced-colors, judge
  and submitted-thing identity and state survive in
  system colours and words; under reduced-motion, state
  changes still without moving content or implying a
  decision that did not happen.

## 4. Proposal gate

Every rejection change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
state word, an error label, or direct labelling cannot
carry the meaning as well; the judge, submitter, subject,
submitted thing, criteria, findings, scope, limits,
reason, effect, correction or resubmission path,
re-submission rule, notification, rejection proof, owner,
acknowledgement, residual obligation, overturn, exit,
verification anchor, and consequence semantics as
published by Backend, including what happens on silence,
decline, failure, compromise, loss, expiry, replacement,
partial or conditional rejection, and escalation and when
the rejection takes effect; the variant and its control
pattern and rejected/partially-rejected/not-rejected
standard; the surfaces and sections affected; the judge,
subject, submitted thing, scope, and call-site denominator
counted on merged `dev` before the change, script-injected
markup included; rejection wording in FA and EN;
truncation, wrap, and scroll behaviour; direction
behaviour in FA/RTL and EN/LTR; the executing and
accepting owners; the single denominator that will move;
and the rollback, which is the exact merge commit to
revert. A record missing any field is returned, not
accepted. Repurposing rejection to fake a decision, hide
a still-accepted thing, widen the rejection silently,
shrink the residual obligation silently, or carry state
is forbidden. No data, threshold, or effect is invented
here; a still-accepted claim stays unbuilt. An assessment
without a manager verdict changes nothing and receives no
credit; a pending pull request never moves a tally.

## 5. Rejection verification, every change

Rejection is per surface, never per subject in isolation,
in FA and EN, light and dark.

- Every rejection answer actually takes effect with its
  declared variant and semantics: the declared judge,
  submitter, subject, submitted thing, criteria,
  findings, scope, limits, reason, effect, correction or
  resubmission path, re-submission rule, notification,
  rejection proof, owner, acknowledgement, residual
  obligation, and verification are present at that call
  site, verified in the rendered layout, not assumed from
  the control name.
- The result is announced with its judge, subject,
  submitted thing, and scope; rejected, partially
  rejected, and not rejected read in words, and empty,
  loading, and failed states are named, never an
  unsubmitted thing dressed as rejected or a failed
  request dressed as a decision, a bare dash, a hidden
  hint, or a silently swallowed read.
- A destructive act on the rejection is provably stated
  before commit with focus on Cancel, including the
  downstream residual obligation, and a still-accepted
  thing provably names its standing beside the control.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together,
  rejection order stays submitted thing to judge to
  effect, and no rejected/accepted, judge/submitter, or
  scope/elapsed pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no judge,
  submitter, subject, submitted thing, scope, evidence,
  consequence, or action is hidden, clipped, or pushed
  into page horizontal scroll, and actions keep the 32/44
  floors.
- Judge, subject, submitted thing, and scope read from
  words beside the rejection; removing colour and badge
  styling loses no information.
- Focus survives update and re-render; rejection controls
  are reachable by keyboard with effect announced, Escape
  and close do not silently reject, a destructive edit
  confirms with focus on Cancel, and the rejection change
  never strands focus or removes its value.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under
  reduced-motion, rejection transitions still without
  moving content.

A surface that cannot be verified is recorded as
unverified with its owner and next step, never rounded up
to a pass. Green CI alone is never rejection acceptance,
and code reading alone never passes an effect or wording
item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals
   and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, control pattern, and state standard before
   the verdict, not after.
3. **Implement** — Frontend #1 changes the shared
   rejection treatment and the pilot surface in one pull
   request per task branch, titled with name and role;
   Frontend #2 adopts in its own sections. Variant,
   semantics, effect, and parity change together, never
   the surface now and parity later.
4. **Verify** — QA re-checks every named surface by
   keyboard, in forced-colors, across collapse widths and
   both directions; the denominator never silently
   shrinks, and a removed dialect needs scripted proof of
   no consumption on the merged tree, including dynamically
   built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard
   result; the manager gives the final verdict and exact
   merge order.
6. **Re-measure** — after the merge wave, affected tallies
   are re-measured on the same denominators; screenshots
   are re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*`
  keys and exact FA/EN text of #77 are the single source
  for state text. No parallel system, synonymous key, or
  new hardcoded text may be created. Implementation wires
  the same 62 keys, adds `tuNoVitals` with the approved
  #200 text, and removes the 29 dead keys only after proof
  of no consumption, with tests. Frontend #1 and Frontend
  #2 execute in their own sections; UI/UX owns text and
  acceptance; QA verifies. Zero of 62 keys are wired
  today. Rejection state and empty text follow the same
  standard; no rejection word is baked into markup in one
  language only.
- **DD1 — D5 amended.** Agent detail is an inline-end
  detail drawer; the separate detail page is removed;
  dialog is only for confirmation or a limited form.
  Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and acceptance;
  QA verifies; Frontend #2 owns drawer connection only in
  its own sections. The rejection surface inside that
  drawer follows this process, and closing the drawer
  returns focus to the invoking action. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No rejection change waives either gate; a
  destructive rejection action still confirms with focus
  on Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no rejection surface
  labels a thing rejected or not rejected from an invented
  criteria or re-submission comparison, and no
  bulk-rejection pattern is introduced under D1.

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
into one rejection score. The rejection change names the
single denominator it moves; moving a tally requires
merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 judge and submitted-thing identity in words, C4
judge, submitter, subject, submitted thing, criteria,
findings, scope, reason, effect, correction or
resubmission path, re-submission rule, notification,
proof, acknowledgement, residual obligation, and named
states stated, C5 direction and values honest in FA/RTL
and EN/LTR, C6 keyboard, touch, RTL, and forced-colors,
C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**.
Ownership is the only pass; family and semantics, judge
and submitted-thing identity, judge, submitter, subject,
submitted thing, criteria, findings, scope, reason,
effect, correction or resubmission path, re-submission
rule, notification, proof, owner, acknowledgement and
named states, direction, and keyboard/touch/RTL/
forced-colors are partial because inline validation,
pre-API rejection in comments, server-error mapping, and
integrity and eligibility signals read in words while
judge, submitter, subject, submitted thing, criteria,
findings, scope, reason, effect, correction or
resubmission path, re-submission rule, notification,
proof, owner, acknowledgement, and residual obligation
never appear together, with unknown, loading, and failed
collapsed into absences and no forced-colors layer, while
both P0 gates and screenshot evidence fail in every
section. Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| REJ1 | Manager verdict adopting this rejection process | Manager, UI/UX |
| REJ2 | One rejection family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| REJ3 | Judge, submitter, subject, submitted thing, criteria, findings, scope, limits, reason, effect, correction or resubmission path, re-submission rule, notification, proof, owner, acknowledgement, residual obligation, overturn, exit, verification, and consequence declared for every variant, FA and EN | Frontend #1, Backend |
| REJ4 | Judge, subject, submitted thing, and scope in words beside the subject, never a silent rejection or collapsed invalid label | Frontend #1, QA |
| REJ5 | Unknown, loading, and failed rejection states named, decision recorded or not | Frontend #2, Backend |
| REJ6 | Direction parity visual/DOM/tab/assistive, submitted-thing-to-judge-to-effect order both directions | Frontend #2, UI/UX |
| REJ7 | One control pattern per variant, consequence and exit before commit, focus survival | Frontend #1, QA |
| REJ8 | Rejection state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| REJ9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| REJ10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next validation, pre-API
rejection, server-error mapping, integrity, eligibility,
compatibility, artifact, update, or delete change so
variant, judge, submitter, subject, submitted thing,
criteria, findings, scope, reason, effect, correction or
resubmission path, re-submission rule, notification,
proof, owner, acknowledgement, and residual obligation
apply from the start. It takes its exact place after a
fresh manager verdict; the design-docs index update
remains last, after a recount.
