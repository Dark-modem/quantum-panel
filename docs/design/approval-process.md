# Approval process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (approval presentation, naming,
approver and subject identity, grant scope and condition
presentation, outcome wording, keyboard and touch behaviour,
and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every approval relied on by an operator — the governed grant
of permission by a named approver for a named subject,
proposal, change, or action to proceed, inside a named scope
and named conditions, recorded before the commit it may gate,
while committing nothing itself and leaving an equivalent
direct path available where one exists — and proof it was an
approval rather than a review, preview, confirmation,
validation, test, simulation, dry run, verdict, audit,
acceptance, sign-off, consent, permission, apply, commit,
save, diff, plan, recommendation, default, pending state, or
silent steering: the declaring source or rule, requester,
approver, subject, proposal identity, grant scope,
conditions, evidence relied on, outcome, scope and limits,
freshness and expiry, revocation path, risks and warnings,
commit and cancel paths, proof nothing was committed by
approving, and partial, conditional, repeated, interrupted,
superseded, stale, revoked, or never-established state. It is
distinct from review, preview, confirmation, validation,
testing, simulation, dry run, diff, plan, verdict, audit,
acceptance, sign-off, consent, permission, apply, commit,
save, undo, rollback, restore, screenshot, thumbnail,
recommendation, suggestion, default, mandate, dismissal,
deferral, reminder, notification, scheduling, expiry, and
deletion: a review judges a proposal against criteria, a
preview renders it read-only, confirmation authorises the
operator's own next step, validation checks it against rules,
a test exercises a real path, a simulation models behaviour,
a dry run executes the planning path without applying, a diff
lists differences, a plan orders intended actions, a verdict
is the final deciding judgement, an audit examines records
after the fact, acceptance accepts a delivered result,
sign-off formally closes a gate, consent is the subject's own
agreement to be acted on, permission is a standing capability
held before any request, apply and commit change state, save
persists a value, undo reverses a commit, rollback returns to
a prior version, a screenshot records pixels, a
recommendation ranks an option, a default pre-selects it, a
reminder re-presents an obligation, scheduling creates
planned work, and expiry ends a surface by time, while an
approval only grants the named permission to proceed, without
itself rendering the proposal as live state, judging its
merit beyond the named conditions, validating, testing,
applying, saving, discharging the underlying obligation,
changing the default, narrowing the alternatives, or raising
the price of the direct path — its exact declaring source or
rule, requester, approver, subject, proposal identity, grant
scope, conditions, evidence, outcome, basis and uncertainty,
freshness, scope, limits, expiry, revocation, risks, commit
path, cancel path, quantifier (this one, each, both, all, or
none), proof nothing was committed, owner, residual
obligation, exit, and what it does not cover. A confirm
dialog, an unlock gesture, a consent note, a permission label,
or a queued state with no declaring source, approver, grant
scope, conditions, outcome, and freshness is never by itself
a governed approval; a confirmation dialog is the operator
authorising their own step rather than a second party
granting permission, a review outcome is judgement rather
than grant, a validation message is a rule result, a
connection test is a test, a dry-run diff is a dry run, an
Apply or Confirm button is commit, a checksum or signature
check is verification of identity rather than permission, a
preselected option is a default, a ranked preferred option is
a recommendation, closing a dialog or pressing Cancel is
decline or dismissal, a toast timing out is expiry, a
scheduled restart or backup is scheduling, a Waiting or
queued label is pending, silence is never approval, consent,
or refusal, and a disabled or absent control is never by
itself an approval or a rejection. Approval never commits
the change it permits, never re-shows a password, token,
recovery code, or other secret as part of the evidence, and
never lets a destructive, irreversible, credential, or
server-token change proceed from approval without the same
confirmation, focus on Cancel, and Backend safety check as
its direct path; an approval that would do so directly is not
an approval variant and is forbidden under this process. An
operator can hold an approval and leave every value unchanged,
cancel or let an approval expire or be revoked with the prior
state exactly in force, and commit from one surface without
downstream consumers changing; absence of an approval
statement is never proof that anything was requested,
approved, rejected, applied, scheduled, or still open unless
the source, subject, scope, point, and denominator are named.
Two approval claims derived from one render, save, or push
are never independent claims. A private key, token, recovery
code, or secret beside the approval result is never approval
text and is never re-shown. It changes no surface, implements
nothing, waives no gate, and claims no sign-off. Open pull
requests are pending and receive no credit; only merged `dev`
evidence counts.
Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md), [responsive
layout](responsive-layout-standard.md), [navigation shell](navigation-shell-standard.md), [keyboard and focus audit](keyboard-focus-audit.md),
[component inventory](component-inventory.md), [modal and dialog](modal-dialog-standard.md), [open design decisions](open-design-decisions.md),
and [state copy FA/EN](state-copy-fa-en.md).

An approval is distinct from capture, shortcut, keybinding,
remapping, reset, unbind, and import as well: capture records
a candidate input, a shortcut invokes a named action from a
named chord, a keybinding is the persistent declared mapping,
a remapping is the governed transition of that mapping, reset
restores a declared default set, unbind removes a mapping,
and import adopts a mapping from another profile, while an
approval is the bounded grant itself — declaring source or
rule, requester, approver, subject, proposal identity, grant
scope, conditions, evidence, outcome, freshness and expiry,
revocation, risks and warnings, commit path, cancel path, and
proof of what was and was not committed — that ends in
exactly one of granted, rejected, cancelled, expired, revoked,
or superseded. A rendered summary proves at most what the
named source computed at the named point, never a committed
value, consent, approval, validation pass, test pass, or
conflict resolution; approval never executes the action it
permits, never traps the operator without a named cancel that
works by keyboard, touch, and pointer, never hides a
condition outside its declared scope, and a cancelled,
expired, revoked, or superseded approval leaves the prior
state exactly in force and says so in words. An approval that
would render a secret, or commit a destructive, irreversible,
credential, or server-token change without the same
confirmation, focus on Cancel, and Backend safety check as
its direct path, is not an approval variant and is forbidden.
The approval state is announced in words and to assistive
technology when it opens, when its proposal or conditions
change, and when it ends, never by colour, pulsing, or
position alone, and focus returns to the named invoking
control on every exit.

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Approval presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared approval treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Declaring source or rule, requester, approver, subject, proposal identity, grant scope, conditions, evidence, outcome, basis and uncertainty, freshness and expiry, revocation, scope, limits, risks and warnings, commit and cancel semantics, proof of non-commit, owner, residual obligation, exit, verification, and consequence semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception, and no requester is the
sole approver of its own proposal where a separate approver
is declared. QA only verifies and does not own a fix. UI/UX
does not implement panel code unless a manager task
explicitly expands scope. Backend publishes the declaring
source or rule, requester, approver, subject, proposal
identity, grant scope, conditions, evidence, outcome, basis
and uncertainty, freshness and expiry, revocation, scope,
limits, risks and warnings, commit and cancel semantics,
proof of non-commit, owner, residual obligation, exit, and
verification; UI/UX states how that approval is presented,
named, and reached. Neither may invent the other's half: the
approval surface never states a grant, condition, outcome,
freshness, risk, or completion Backend did not publish, and
no approval is derived from a failed fetch, a timeout, a
disabled control, a raw error string, or a guess that silence
means approval, consent, refusal, or indifference. Credential
and server-token approval semantics stay with DevOps; Backend
publishes the operator-facing approval fact, and no approval
of a credential or server-token change without its full
direct-path confirmation is offered at all.

## 2. Approval on merged `dev` today

No governed operator approval family ships, and no surface
declares a bounded grant with approver, grant scope,
conditions, outcome, freshness, expiry, revocation, and proof
of non-commit together; the word is rebuilt per surface under
competing meanings. In the twenty-one panel script, markup,
and style files on merged `dev`, the substring `approve`
appears once, `approval` and `approver` zero, `reject` 38
times, `confirm` 164 times, `verdict` 24 times, `review` 154
times, `accept` 27 times, `decline` zero, `consent` six
times, `permission` eight times, `authoriz` 21 times, `grant`
once inside a vendored licence header, `pending` 68 times,
`queued` nine times, and `sign-off`, `signoff`,
`forced-colors`, and `aria-keyshortcuts` zero. Whether a
surface is an approval, confirmation, consent, permission, or
commit is carried by handler choice and adjacency, and no
surface names the declaring source or rule, requester,
approver, subject, proposal identity, grant scope,
conditions, evidence, outcome, basis and uncertainty,
freshness, expiry, revocation, scope, limits, risks, commit
path, cancel path, proof of non-commit, owner, residual
obligation, and what the approval does not cover beside the
control.
The enterprise confirm modal is the clearest would-be
approval grammar and still declares no approval. Its own
comment names an approve/cancel contract replacing native
confirm (`app.js:249`), the dialog resolves a boolean from
the danger-labelled Yes button or Cancel, close, and overlay
click (`app.js:252-276`), and initial focus lands on the
danger button itself (`app.js:260`). Yet no surface names a
requester distinct from the approver, a grant scope, named
conditions, an outcome record distinct from the boolean,
when the evidence was computed, when the grant expires, or
how it is revoked, so approval, confirmation, and commit
share one dialog.
Consent gestures form a second grammar, consent and approval
fused. Active benchmark measurement requires consent from
both endpoints with cleanup acknowledged separately by each
(`app.js:1022`, `index.html:3109`), the running phase reads
Checking endpoint consent beside measuring and cleanup
receipts (`app.js:10195`), and unlocking a locked setup form
is declared the explicit replace consent with no modal
confirm and no second Overwrite button (`app.js:3821-3822`,
`3934`). Yet no surface names who granted what to whom, which
scope and conditions the consent covers, when it expires, or
how it is withdrawn, so consent, unlock, and approval share
one gesture.
Permission labels form a third grammar, standing capability
and grant fused. The GitHub token help names a required
permission, Contents read-only, beside the field
(`index.html:3215`), a failed read renders Permission
insufficient (`app.js:4947`), and authorization wording is
otherwise credential plumbing — `authorized_keys` lines,
Bearer headers, and unauthorized login states (`app.js:872`,
`11468`, `i18n-fa.js:1941`). Yet no surface names a request,
an approver, a granted scope with conditions, an expiry, or
a revocation path, so permission, credential, and approval
share one label.
Persian rendering forms a fourth grammar, one word and no
outcome vocabulary. Confirm renders as «تأیید» (`i18n-fa.js:879`)
and the same word carries two-factor authentication,
password confirmation, confirm-and-enable, and server
confirmation of a queued update (`i18n-fa.js:186-187`, `781`,
`1369`, `2341`), while consent renders as «رضایت»
(`i18n-fa.js:3811`). Yet no surface names a governed FA/EN
vocabulary for approval outcomes — approved, rejected,
changes requested, deferred, expired, revoked — so the same
act reads as confirmation in one place and authentication in
another.

## 3. The approval contract

- **Approval must earn its place.** The approval surface is
  presented only when it names a real, Backend-published
  declaring source or rule, requester, approver, subject,
  proposal identity, grant scope, conditions, evidence,
  outcome, basis and uncertainty, freshness and expiry,
  revocation, scope, limits, risks and warnings, commit path,
  cancel path, proof of non-commit, owner, residual
  obligation, exit, verifier, verification, and consequence,
  and a manager verdict records why that variant, rather than
  review, preview, confirmation, validation, a test, a diff,
  a plan, a state word, an error label, a recommendation, a
  default, scheduling, or direct labelling, carries the
  meaning. Approval never creates urgency, scarcity, social
  proof, a grant, consent, or a completed change Backend did
  not publish, never moves the operator by itself, never
  changes a default or preselects an option, never substitutes
  for a heading, caption, or empty state, and operational
  status is never carried by approval alone. Inventing the
  approval dialect per section, and calling review, preview,
  confirmation, validation, testing, simulation, dry run,
  diff, plan, verdict, audit, acceptance, sign-off, consent,
  permission, apply, commit, save, undo, rollback, restore,
  screenshot, thumbnail, recommendation, suggestion, default,
  mandate, dismissal, scheduling, pending, expiry, and
  silence the same approval without declared semantics, are
  forbidden. Dark patterns are forbidden: confirm-shaming,
  false urgency or scarcity, invented social proof, hidden or
  unequal alternatives, preselection, obstruction, nagging
  past the scope limit, and making the direct path costlier
  than using the approval.
- **One family, named variants, declared semantics.** Approval
  is exactly one of: proposal approval granting a named
  proposal to proceed inside a named scope and conditions;
  change approval granting a named difference before commit;
  candidate approval granting a named signed or versioned
  candidate; conditional approval granting only while named
  conditions hold; partial approval granting a named part and
  explicitly not the rest; repeated or renewed approval;
  no-approval (no grant may be recorded before commit, named
  in words rather than hiding the path); stale, expired, or
  revoked approval; rejected approval request; disabled or
  opted-out approval; declared not approval — review, preview,
  confirmation, validation, test, simulation, dry run, diff,
  plan, verdict, audit, acceptance, sign-off, consent,
  permission, apply, commit, save, undo, rollback, restore,
  screenshot, thumbnail, recommendation, suggestion, default,
  mandate, reminder, notification, dismissal, deferral, or
  scheduling; or internal handling declared as not approval
  (pending, hold, timer expiry, queue eviction, re-render
  hiding, failure, timeout, or silence). An approval that
  would commit a destructive, irreversible, credential, or
  server-token change without the same confirmation and
  Backend safety check as its direct path, or render a secret,
  is not a variant and is forbidden. Each variant states its
  declaring source or rule, requester, approver, subject,
  proposal identity, grant scope, conditions, evidence,
  outcome, basis and uncertainty, freshness and expiry,
  revocation, scope, limits, risks and warnings, commit path,
  cancel path, proof of non-commit, owner, residual
  obligation, exit, and verification in the same declaration,
  and is never a second badge, toast, or bare dash in approval
  clothing.
- **Approval never shrinks silently.** Approval for one
  subject never by itself discharges the wider question: every
  approval names which subject is granted, which scope and
  conditions were granted, which were not, which alternatives
  remain open now, what the direct path costs (nothing, unless
  Backend publishes otherwise), and who still owes any
  residual obligation; partial approval is named partial in
  words, and a downstream acknowledgement never discharges an
  upstream residual obligation early. Approval wider than the
  declared scope, presented past its expiry, or naming an
  outcome outside the published limit is exceeded or still
  open, named in words, and never silently clamped, extended,
  or repeated.
- **Approval, partial approval, and not an approval are three
  facts.** Approval names a named declaring source or rule
  transparently stating grant scope, conditions, evidence, and
  outcome for the named subject inside its scope, limits, and
  freshness window, with alternatives and the direct path
  still available; partial approval names the part granted and
  the part explicitly not granted, opaque, or still open; and
  not an approval names review, preview, confirmation,
  validation, a test, simulation, dry run, diff, plan, verdict,
  audit, acceptance, sign-off, consent, permission, apply,
  commit, save, undo, rollback, screenshot, thumbnail,
  recommendation, suggestion, default, mandate, reminder,
  notification, dismissal, expiry, scheduling, pending, or a
  thing never presented. Conditionally approved, repeatedly
  presented, interrupted, resumed, left, opted out, revoked,
  superseded, undetermined, unreported, replaced, and not
  applicable are further distinct facts. Each is named in
  words and never collapsed into one badge, toast, dash,
  disabled control, or error signal. An approval is never
  merely hidden, preselected, required, resolved, or absent,
  approval, consent, or refusal is never inferred from
  silence, a timeout, or a vanished surface alone, and an
  operator inside an approval is never the approver or owner
  by adjacency.
- **Source and freshness are stated in words, never silent
  approval.** Every surface names its declaring source or
  rule, requester, approver, subject, proposal identity, grant
  scope, conditions, evidence, outcome, basis and uncertainty,
  scope and limits, the computed point, the freshness window
  and expiry, revocation, risks and warnings, the commit path,
  the cancel path, proof of non-commit, the owner, the
  residual obligation, the verifier, the presentation time,
  and what the approval does not cover beside the control, in
  FA and EN. Latin technical values, times, and dates sit in
  `<bdi>`; counts, durations, and identifiers are never
  mirrored or reordered, and FA Jalali and EN Gregorian dates
  are never interchanged silently. Approval that cannot name
  its source or rule, approver, grant scope, conditions,
  evidence, and freshness is not presented as approval.
- **Grant scope, conditions, and exit are explicit.** Grant
  scope, conditions, evidence, outcome, and scope are different
  promises and are never interchanged: the surface states the
  subject, each condition granted and why it matters, each
  condition not granted, any basis offered and its uncertainty,
  which alternatives remain, what would withdraw, revoke, or
  supersede the approval, what viewing, cancelling, and the
  direct path each cost, how long it stays valid, what
  completes arrival, and how the operator leaves, defers, or
  opts out of the class. Using the direct path from approval
  is costless unless Backend publishes a real consequence in
  words; a stored flag never converts viewing into completion,
  approval, or consent; and approval is never presented as the
  commit itself unless a commit is declared.
- **Scheduling, pending, and expiry are not approval.** A
  scheduled restart or backup, a pending, Waiting, or queued
  label, a preselected default, timer expiry, queue eviction,
  re-render hiding, navigation away, and loss of focus happen
  without transparent approval and are named as such, never as
  an approval or acknowledged. An error or action prompt that
  must be seen follows the feedback standard and is not hidden
  into silence; where approval is allowed, every alternative
  remains reachable by a named path of equal dignity.
- **Cancelling and opting out survive the approval.** View,
  cancel, leave, defer, revoke, and opt-out paths are named
  before commit, remain reachable by keyboard, and carry equal
  dignity; none is hidden, shamed, or made costlier than using
  the approval. Focus after any choice lands on the subject or
  a named successor, never on the document body by accident,
  and the result, including any scope or opt-out state, is
  announced in words.
- **Proposal integrity and non-interference.** Every approval
  names its subject element or region in words, why it is
  shown, what the operator should notice, and what result is
  expected; requester, approver, subject, and proposal identity
  are stated in words, never by glyph, colour, position, icon,
  or separator alone, an approval never commits while the
  operator is merely viewing, scrolling, or copying unless that
  commit is the declared variant, never overrides a browser or
  operating-system chord silently, never traps focus, never
  blocks the underlying task beyond the declared modal
  behaviour, and never activates, edits, submits, or deletes
  beyond the named commit on the operator's behalf. A missing,
  hidden, moved, disabled, or re-rendered subject pauses or
  ends the approval in words with a named alternative or exit
  path, never silently substitutes an unrelated proposal or
  claims the change was applied. Cancelling, expiring, or
  revoking restores the named prior value, focus, scroll, and
  selection, or states in words what could not be restored,
  and a conflict with a newer proposal is named in words before
  either approval is presented as current.
- **Identity, staleness, and persistence are explicit.** Every
  approval names its proposal identity, subject, requester,
  approver, grant scope, conditions, and outcome in words,
  scope, origin, persistence scope, and version; staleness from
  a newer current state, a changed input, or an expired
  freshness window is named in words before the approval is
  presented as committable, and the resolution — refresh, keep
  viewing read-only, or cancel — is the operator's named
  choice, never silent last-write-wins. Viewing, refreshing,
  cancelling, revoking, and committing each state what changes,
  what is removed, what remains reachable by the direct path,
  and how the prior state is restored, before commit; an
  approval that cannot persist where it claims to persist is
  named session-only in words, never presented as saved.
- **Approval, commit, and undo are explicit.** Approval names
  the subject, proposal identity, grant scope, conditions,
  evidence, outcome, risks, scope, freshness, expiry,
  revocation, and cancel path before commit, and states in
  words that approving does not apply the change. Commit
  applies exactly the approved proposal identity inside the
  granted scope and conditions, or names in words that it
  recomputed a different proposal and approves that difference
  first; commit is atomic for the named change: either the
  proposed state and its conflict resolution take effect
  together with proof, or the prior state remains exactly in
  force and the failure is named in words; a partial write is
  never presented as an approval. Undo restores the exact prior
  state, scope, focus, scroll, and selection, or states in
  words what could not be restored, and reset and import each
  name every value they remove or replace before commit.
- **Keyboard, touch, direction, and forced-colors.** Approval
  controls are reachable and operable by keyboard, are
  discoverable beside the subject they grant, Escape behaviour
  is declared per variant and never silently commits, approves,
  rejects, or decides the subject, and touch targets keep the
  32px floor and 44px preferred size. Visual, DOM, tab, and
  assistive order agree in FA/RTL and EN/LTR, with grant scope
  before conditions before outcome in both directions and
  notation that does not reverse subject and approver silently.
  In forced-colors, approver, subject, and outcome identity and
  state survive in system colours and words; under
  reduced-motion, approval still happens without moving content
  or implying a grant that did not happen.

## 4. Proposal gate

Every approval change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why review,
preview, confirmation, validation, a test, a diff, a plan, a
state word, an error label, a recommendation, a default,
scheduling, or direct labelling cannot carry the meaning as
well; the declaring source or rule, requester, approver,
subject, proposal identity, grant scope, conditions, evidence,
outcome, basis and uncertainty, freshness and expiry,
revocation, scope, limits, risks and warnings, commit path,
cancel path, proof of non-commit, owner, residual obligation,
exit, verification anchor, and consequence semantics as
published by Backend, including what happens on silence,
cancelling, failure, compromise, loss, expiry, revocation,
replacement, partial or conditional approval, interrupted,
left, or opted-out approval, and escalation and when the
approval takes effect; the variant and its control pattern and
approval/partial-approval/not-an-approval standard; the
surfaces and sections affected; the declaring source or rule,
requester, approver, subject, proposal identity, grant scope,
point, scope, and call-site denominator counted on merged
`dev` before the change, script-injected markup included;
approval wording in FA and EN; truncation, wrap, and scroll
behaviour; direction behaviour in FA/RTL and EN/LTR; the
executing and accepting owners; the single denominator that
will move; and the rollback, which is the exact merge commit
to revert. A record missing any field is returned, not
accepted. Repurposing approval to fake a grant, hide a
still-open thing, widen the grant silently, exceed the scope
limit, preselect an option, shame or obstruct the direct path,
shrink the residual obligation silently, bypass a safety
check, or carry state is forbidden. No data, threshold, point,
or effect is invented here; a still-open claim stays unbuilt.
An assessment without a manager verdict changes nothing and
receives no credit; a pending pull request never moves a
tally.

## 5. Approval verification, every change

Approval is per subject and point, never per prompt in
isolation, in FA and EN, light and dark.
- Every approval answer actually takes effect with its
  declared variant and semantics: the declared declaring source
  or rule, requester, approver, subject, proposal identity,
  grant scope, conditions, evidence, outcome, basis and
  uncertainty, freshness and expiry, revocation, scope, limits,
  risks and warnings, commit path, cancel path, proof of
  non-commit, owner, residual obligation, and verification are
  present at that call site, verified in the rendered layout,
  not assumed from the control name.
- The result is announced with its declaring source or rule,
  subject, approver, outcome, and point; approval, partial
  approval, and not an approval read in words, and empty,
  loading, and failed states are named, never an unpresented
  thing dressed as an approval or an expired toast dressed as
  an approval, a bare dash, a hidden hint, or a silently
  swallowed read.
- A destructive act from the approval is provably stated before
  commit with focus on Cancel, including the downstream
  residual obligation, and a still-open thing provably names
  its standing and point beside the control.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, approval
  order stays subject to approver to grant scope to conditions
  to outcome, and no approval/open, approver/subject,
  scope/outcome, or scope/elapsed pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no declaring source or
  rule, requester, approver, subject, proposal identity, grant
  scope, scope, point, evidence, consequence, or action is
  hidden, clipped, or pushed into page horizontal scroll, and
  actions keep the 32/44 floors.
- Approver, subject, and outcome read from words beside the
  approval; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; approval controls are
  reachable by keyboard with effect and point announced, Escape
  and close do not silently commit, approve, reject, opt out,
  or decide the subject, a destructive edit confirms with focus
  on Cancel, and the approval change never strands focus or
  removes its value.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion, approval
  transitions still without moving content.
A surface that cannot be verified is recorded as unverified
with its owner and next step, never rounded up to a pass.
Green CI alone is never approval acceptance, and code reading
alone never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the denominator counted on merged `dev`, script literals and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the variant, control pattern, and state standard before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared approval treatment and the pilot surface in one pull request per subject branch, titled with name and role; Frontend #2 adopts in its own sections. Variant, semantics, effect, and parity change together, never the surface now and parity later.
4. **Verify** — QA re-checks every named surface by keyboard, in forced-colors, across collapse widths and both directions; the denominator never silently shrinks, and a removed dialect needs scripted proof of no consumption on the merged tree, including dynamically built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard result; the manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are re-measured on the same denominators; screenshots are re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys
  and exact FA/EN text of #77 are the single source for state
  text. No parallel system, synonymous key, or new hardcoded
  text may be created. Implementation wires the same 62 keys,
  adds `tuNoVitals` with the approved #200 text, and removes
  the 29 dead keys only after proof of no consumption, with
  tests. Frontend #1 and Frontend #2 execute in their own
  sections; UI/UX owns text and acceptance; QA verifies. Zero
  of 62 keys are wired today. Approval state and empty text
  follow the same standard; no approval word is baked into
  markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. The approval surface
  inside that drawer follows this process, and closing the
  drawer returns focus to the invoking action. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No approval change waives either gate; a
  destructive approval action still confirms with focus on
  Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold or point is invented;
  D3/D12/Q1 require Backend/QA evidence, so no approval surface
  labels a thing an approval, urgent, scarce, or socially
  proven from an invented presentation-point comparison, and no
  bulk-action approval pattern is introduced under D1.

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

Unlike denominators are never added, averaged, or turned into
one approval score. The approval change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
approver and subject identity in words, C4 declaring source
or rule, requester, approver, subject, proposal identity,
grant scope, conditions, evidence, outcome, basis and
uncertainty, freshness and expiry, revocation, scope, limits,
risks and warnings, commit path, cancel path, proof of
non-commit, owner, residual obligation, and named states
stated, C5 direction and values honest in FA/RTL and EN/LTR,
C6 keyboard, touch, RTL, and forced-colors, C7 P0 gate closed,
C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is
the only pass; family and semantics, approver and subject
identity, declaring source or rule, proposal identity, grant
scope, conditions, evidence, outcome, basis and uncertainty,
freshness and expiry, revocation, scope, limits, risks, commit
and cancel paths, proof of non-commit, owner, residual
obligation and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because the
confirm modal, consent gestures, and permission labels read in
words while declaring source or rule, requester, approver,
subject, proposal identity, grant scope, conditions, evidence,
outcome, freshness, expiry, revocation, scope, limits, risks,
commit path, cancel path, proof of non-commit, owner, and
residual obligation never appear together, with unknown,
loading, and failed collapsed into absences and no
forced-colors layer, while both P0 gates and screenshot
evidence fail in every section. Screenshots are **0/108**; no
section acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| APV1 | Manager verdict adopting this approval process | Manager, UI/UX |
| APV2 | One approval family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| APV3 | Declaring source or rule, requester, approver, subject, proposal identity, grant scope, conditions, evidence, outcome, basis and uncertainty, freshness and expiry, revocation, scope, limits, risks and warnings, commit path, cancel path, proof of non-commit, owner, residual obligation, exit, verification, and consequence declared for every variant, FA and EN | Frontend #1, Backend |
| APV4 | Approver, subject, and outcome in words beside the subject, never silent approval or a collapsed approval label | Frontend #1, QA |
| APV5 | Unknown, loading, and failed approval states named, outcome recorded or not | Frontend #2, Backend |
| APV6 | Direction parity visual/DOM/tab/assistive, subject-to-approver-to-grant-scope-to-conditions-to-outcome order both directions | Frontend #2, UI/UX |
| APV7 | One control pattern per variant, consequence and exit before commit, focus survival | Frontend #1, QA |
| APV8 | Approval state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| APV9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| APV10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next approval, review, preview,
confirmation, validation, test, simulation, dry-run, diff,
plan, apply, commit, save, undo, rollback, restore, backup,
update, credential, capture, remapping, keybinding, shortcut,
command palette, navigation, dialog, drawer, toast, banner, or
feedback change so variant, declaring source or rule,
requester, approver, subject, proposal identity, grant scope,
conditions, evidence, outcome, basis and uncertainty, freshness
and expiry, revocation, scope, limits, risks and warnings,
commit path, cancel path, proof of non-commit, owner, and
residual obligation apply from the start. It takes its exact
place after a fresh manager verdict; the design-docs index
update remains last, after a recount.
