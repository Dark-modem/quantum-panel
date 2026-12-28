# Verdict process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (verdict presentation, naming,
decider and subject identity, question, criteria and
decision-scope presentation, outcome wording, keyboard and touch behaviour,
and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every verdict relied on by an operator — the final
deciding judgement by a named decider on a named question
about a named subject, proposal, change, or state, against
named criteria and evidence, binding inside a named scope
and named conditions, recorded before the commit it may gate,
while committing nothing itself and leaving an equivalent
direct path available where one exists — and proof it was an
verdict rather than a review, preview, confirmation,
validation, test, simulation, dry run, verdict, audit,
acceptance, sign-off, consent, permission, apply, commit,
save, diff, plan, recommendation, default, pending state, or
silent steering: the declaring source or rule, submitter,
decider, subject, proposal identity, decision scope,
conditions, evidence relied on, outcome, scope and limits,
freshness and expiry, appeal and supersession path, risks and warnings,
commit and cancel paths, proof nothing was committed by
deciding, and partial, conditional, repeated, interrupted,
superseded, stale, superseded on appeal, or never-established state. It is
distinct from review, preview, confirmation, validation,
testing, simulation, dry run, diff, plan, approval, audit,
acceptance, sign-off, consent, permission, apply, commit,
save, undo, rollback, restore, screenshot, thumbnail,
recommendation, suggestion, default, mandate, dismissal,
deferral, reminder, notification, scheduling, expiry, and
deletion: a review judges a proposal against criteria, a
preview renders it read-only, confirmation authorises the
operator's own next step, validation checks it against rules,
a test exercises a real path, a simulation models behaviour,
a dry run executes the planning path without applying, a diff
lists differences, a plan orders intended actions, an approval grants
permission to proceed, an audit examines records
after the fact, acceptance accepts a delivered result,
sign-off formally closes a gate, consent is the subject's own
agreement to be acted on, permission is a standing capability
held before any request, apply and commit change state, save
persists a value, undo reverses a commit, rollback returns to
a prior version, a screenshot records pixels, a
recommendation ranks an option, a default pre-selects it, a
reminder re-presents an obligation, scheduling creates
planned work, and expiry ends a surface by time, while an
verdict only decides the named permission to proceed, without
itself rendering the proposal as live state, judging its
merit beyond the named conditions, validating, testing,
applying, saving, discharging the underlying obligation,
changing the default, narrowing the alternatives, or raising
the price of the direct path — its exact declaring source or
rule, submitter, decider, subject, proposal identity, decision
scope, conditions, evidence, outcome, basis and uncertainty,
freshness, scope, limits, expiry, appeal/supersession, risks, commit
path, cancel path, quantifier (this one, each, both, all, or
none), proof nothing was committed, owner, residual
obligation, exit, and what it does not cover. A confirm
dialog, an unlock gesture, a consent note, a permission label,
or a queued state with no declaring source, decider, decision
scope, conditions, outcome, and freshness is never by itself
a governed verdict; a confirmation dialog is the operator
authorising their own step rather than a second party
deciding a question, a review outcome is findings rather
than the final deciding judgement, a validation message is a rule result, a
connection test is a test, a dry-run diff is a dry run, an
Apply or Confirm button is commit, a checksum or signature
check is verification of identity rather than permission, a
preselected option is a default, a ranked preferred option is
a recommendation, closing a dialog or pressing Cancel is
decline or dismissal, a toast timing out is expiry, a
scheduled restart or backup is scheduling, a Waiting or
queued label is pending, silence is never a verdict, consent,
or refusal, and a disabled or absent control is never by
itself a verdict or a rejection. Verdict never commits
the change it decides on, never re-shows a password, token,
recovery code, or other secret as part of the evidence, and
never lets a destructive, irreversible, credential, or
server-token change proceed from verdict without the same
confirmation, focus on Cancel, and Backend safety check as
its direct path; a verdict that would do so directly is not
a verdict variant and is forbidden under this process. An
operator can hold a verdict and leave every value unchanged,
cancel or let a verdict expire or be superseded on appeal with the prior
state exactly in force, and commit from one surface without
downstream consumers changing; absence of a verdict
statement is never proof that anything was requested,
decided, rejected, applied, scheduled, or still open unless
the source, subject, scope, point, and denominator are named.
Two verdict claims derived from one render, save, or push
are never independent claims. A private key, token, recovery
code, or secret beside the verdict result is never verdict
text and is never re-shown. It changes no surface, implements
nothing, waives no gate, and claims no sign-off. Open pull
requests are pending and receive no credit; only merged `dev`
evidence counts.
Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md), [responsive
layout](responsive-layout-standard.md), [navigation shell](navigation-shell-standard.md), [keyboard and focus audit](keyboard-focus-audit.md),
[component inventory](component-inventory.md), [modal and dialog](modal-dialog-standard.md), [open design decisions](open-design-decisions.md),
and [state copy FA/EN](state-copy-fa-en.md).

A verdict is distinct from capture, shortcut, keybinding,
remapping, reset, unbind, and import as well: capture records
a candidate input, a shortcut invokes a named action from a
named chord, a keybinding is the persistent declared mapping,
a remapping is the governed transition of that mapping, reset
restores a declared default set, unbind removes a mapping,
and import adopts a mapping from another profile, while an
verdict is the bounded decision itself — declaring source or
rule, submitter, decider, subject, proposal identity, decision
scope, conditions, evidence, outcome, freshness and expiry,
appeal/supersession, risks and warnings, commit path, cancel path, and
proof of what was and was not committed — that ends in
exactly one of decided, rejected, cancelled, expired, superseded on appeal,
or superseded. A rendered summary proves at most what the
named source computed at the named point, never a committed
value, consent, verdict, validation pass, test pass, or
conflict resolution; verdict never executes the action it
decides on, never traps the operator without a named cancel that
works by keyboard, touch, and pointer, never hides a
condition outside its declared scope, and a cancelled,
expired, superseded on appeal, or superseded verdict leaves the prior
state exactly in force and says so in words. A verdict that
would render a secret, or commit a destructive, irreversible,
credential, or server-token change without the same
confirmation, focus on Cancel, and Backend safety check as
its direct path, is not a verdict variant and is forbidden.
The verdict state is announced in words and to assistive
technology when it opens, when its proposal or conditions
change, and when it ends, never by colour, pulsing, or
position alone, and focus returns to the named invoking
control on every exit.

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Verdict presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared verdict treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Declaring source or rule, submitter, decider, subject, proposal identity, decision scope, conditions, evidence, outcome, basis and uncertainty, freshness and expiry, appeal/supersession, scope, limits, risks and warnings, commit and cancel semantics, proof of non-commit, owner, residual obligation, exit, verification, and consequence semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner decides its own exception, and no submitter is the
sole decider of its own proposal where a separate decider
is declared. QA only verifies and does not own a fix. UI/UX
does not implement panel code unless a manager task
explicitly expands scope. Backend publishes the declaring
source or rule, submitter, decider, subject, proposal
identity, decision scope, conditions, evidence, outcome, basis
and uncertainty, freshness and expiry, appeal/supersession, scope,
limits, risks and warnings, commit and cancel semantics,
proof of non-commit, owner, residual obligation, exit, and
verification; UI/UX states how that verdict is presented,
named, and reached. Neither may invent the other's half: the
verdict surface never states a decision, condition, outcome,
freshness, risk, or completion Backend did not publish, and
no verdict is derived from a failed fetch, a timeout, a
disabled control, a raw error string, or a guess that silence
means verdict, consent, refusal, or indifference. Credential
and server-token verdict semantics stay with DevOps; Backend
publishes the operator-facing verdict fact, and no verdict
of a credential or server-token change without its full
direct-path confirmation is offered at all.

## 2. Verdict on merged `dev` today

No governed operator verdict family ships, and no surface
declares a final deciding judgement with decider, question,
criteria, findings, outcome, freshness, expiry, appeal and
supersession, and proof of non-commit together; the word is
rebuilt per surface under competing meanings. In the
twenty-one panel script, markup, and style files on merged
`dev`, the substring `verdict` appears 24 times, `review` 154
times, `confirm` 164 times, `approve` once, `approval` and
`approver` zero, `reject` 38 times, `accept` 27 times,
`decline` and `assess` zero, `audit` 67 times, `consent` six
times, `permission` eight times, `pending` 68 times, and
`sign-off`, `signoff`, `forced-colors`, and
`aria-keyshortcuts` zero. Whether a surface is a verdict,
review finding, state badge, gate, or commit is carried by
handler choice and adjacency, and no surface names the
declaring source or rule, submitter, decider, subject,
question, proposal identity, criteria, evidence, findings,
outcome, basis and uncertainty, freshness, expiry, appeal
and supersession, scope, limits, risks, commit path, cancel
path, proof of non-commit, owner, residual obligation, and
what the verdict does not cover beside the control.
Doctor tunnel verdicts form the first grammar, outcome and
badge fused. A tunnel verdict of PASS renders Working, FAIL
renders Failing, and anything else renders Unreachable
(`app.js:8434-8435`), beside service, session, and data
layers and latency (`app.js:8440-8441`), with the reason shown
only when the verdict is not PASS (`app.js:8442`), and the
same mapping is duplicated in a second doctor surface
(`app.js:8527-8535`) and copied into a text report with its
reason (`app.js:8466`). Yet no surface names the decider, the
question, the criteria separating PASS, FAIL, and
Unreachable, when the evidence was computed, how long the
verdict stays fresh, or how it is appealed, so verdict,
state, and badge share one word.
Reverse-path diagnosis forms a second grammar, verdict and
fix gate fused. HEALTHY and UNKNOWN get their own badges and
every other verdict renders as a warning badge carrying the
raw value (`app.js:8477-8481`), evidence and a suggested fix
sit beside confidence and checked time (`app.js:8490-8501`),
and Show plan and Apply fix appear only when the verdict is
neither HEALTHY nor UNKNOWN (`app.js:8492-8496`), with a
dry-run plan or a Before to After verdict line after the fix
(`app.js:8510`). Yet no surface names who decided, which
criteria the diagnosis failed, what confidence means, when
the verdict expires, or whether Apply commits exactly the
diagnosed fix, so verdict, review finding, and commit gate
share one card.
Gate verdicts form a third grammar, eligibility and verdict
fused. The tested-engine gate verdict for an agent is the
server `can_enable` and `block_reason` carried into the cores
grid and install picker (`app.js:12807-12811`), a fresh
install is blocked with its reason in a disabled checkbox
title (`app.js:13056-13060`), a legacy engine stays a
maintenance target only on the agent reporting it installed
even with a stale or absent UI verdict (`meshtabs.js:3177-3179`),
and a rescue probe verdict maps ok, one-way block, host
unreachable, and service down to four toasts, with any
unrecognised value falling back to the down message
(`app.js:9296-9298`). Yet no surface names the criteria, the
evidence point, the freshness window, or the appeal path,
and an unrecognised verdict silently reads as down, so
verdict, permission, and toast share one value.
Aggregate and match verdicts form a fourth grammar, summary
and verdict fused. Overall health is declared in a comment
to be the alert engine verdict (`app.js:12372-12375`) while
the card itself renders Unknown, Not monitored, Healthy,
Critical, or Warning from open-alert counts alone
(`app.js:12379-12389`), and the ctunnel three-way block
passes through three source counts, the match verdict, and
the named mismatches with null or absent fields rendered as
a dash, never invented (`app.js:14311-14314`). Yet no surface
names the decider beside the card, the criteria behind
Healthy, the denominator behind the match, or when either
verdict goes stale, and Persian rendering has no governed
FA/EN vocabulary for verdict outcomes — decided, rejected,
deferred, expired, superseded — so the same judgement reads
as health in one place and eligibility in another.

## 3. The verdict contract

- **Verdict must earn its place.** The verdict surface is
  presented only when it names a real, Backend-published
  declaring source or rule, submitter, decider, subject,
  proposal identity, decision scope, conditions, evidence,
  outcome, basis and uncertainty, freshness and expiry,
  appeal/supersession, scope, limits, risks and warnings, commit path,
  cancel path, proof of non-commit, owner, residual
  obligation, exit, verifier, verification, and consequence,
  and a manager verdict records why that variant, rather than
  review, preview, confirmation, validation, a test, a diff,
  a plan, a state word, an error label, a recommendation, a
  default, scheduling, or direct labelling, carries the
  meaning. Verdict never creates urgency, scarcity, social
  proof, a decision, consent, or a completed change Backend did
  not publish, never moves the operator by itself, never
  changes a default or preselects an option, never substitutes
  for a heading, caption, or empty state, and operational
  status is never carried by verdict alone. Inventing the
  verdict dialect per section, and calling review, preview,
  confirmation, validation, testing, simulation, dry run,
  diff, plan, approval, audit, acceptance, sign-off, consent,
  permission, apply, commit, save, undo, rollback, restore,
  screenshot, thumbnail, recommendation, suggestion, default,
  mandate, dismissal, scheduling, pending, expiry, and
  silence the same verdict without declared semantics, are
  forbidden. Dark patterns are forbidden: confirm-shaming,
  false urgency or scarcity, invented social proof, hidden or
  unequal alternatives, preselection, obstruction, nagging
  past the scope limit, and making the direct path costlier
  than using the verdict.
- **One family, named variants, declared semantics.** Verdict
  is exactly one of: proposal verdict deciding a named
  proposal against named criteria inside a named scope;
  change verdict deciding a named difference before commit;
  candidate verdict deciding a named signed or versioned
  candidate; conditional verdict deciding only while named
  conditions hold; partial verdict deciding a named part and
  explicitly not the rest; repeated or renewed verdict;
  no-verdict (no verdict may be recorded before commit, named
  in words rather than hiding the path); stale, expired, or
  superseded on appeal verdict; rejected verdict; disabled or
  opted-out verdict; declared not verdict — review, preview,
  confirmation, validation, test, simulation, dry run, diff,
  plan, approval, audit, acceptance, sign-off, consent,
  permission, apply, commit, save, undo, rollback, restore,
  screenshot, thumbnail, recommendation, suggestion, default,
  mandate, reminder, notification, dismissal, deferral, or
  scheduling; or internal handling declared as not verdict
  (pending, hold, timer expiry, queue eviction, re-render
  hiding, failure, timeout, or silence). A verdict that
  would commit a destructive, irreversible, credential, or
  server-token change without the same confirmation and
  Backend safety check as its direct path, or render a secret,
  is not a variant and is forbidden. Each variant states its
  declaring source or rule, submitter, decider, subject,
  proposal identity, decision scope, conditions, evidence,
  outcome, basis and uncertainty, freshness and expiry,
  appeal/supersession, scope, limits, risks and warnings, commit path,
  cancel path, proof of non-commit, owner, residual
  obligation, exit, and verification in the same declaration,
  and is never a second badge, toast, or bare dash in verdict
  clothing.
- **Verdict never shrinks silently.** Verdict for one
  subject never by itself discharges the wider question: every
  verdict names which subject is decided, which scope and
  conditions were decided, which were not, which alternatives
  remain open now, what the direct path costs (nothing, unless
  Backend publishes otherwise), and who still owes any
  residual obligation; partial verdict is named partial in
  words, and a downstream acknowledgement never discharges an
  upstream residual obligation early. Verdict wider than the
  declared scope, presented past its expiry, or naming an
  outcome outside the published limit is exceeded or still
  open, named in words, and never silently clamped, extended,
  or repeated.
- **Verdict, partial verdict, and not a verdict are three
  facts.** Verdict names a named declaring source or rule
  transparently stating decision scope, conditions, evidence, and
  outcome for the named subject inside its scope, limits, and
  freshness window, with alternatives and the direct path
  still available; partial verdict names the part decided and
  the part explicitly not decided, opaque, or still open; and
  not a verdict names review, preview, confirmation,
  validation, a test, simulation, dry run, diff, plan, verdict,
  audit, acceptance, sign-off, consent, permission, apply,
  commit, save, undo, rollback, screenshot, thumbnail,
  recommendation, suggestion, default, mandate, reminder,
  notification, dismissal, expiry, scheduling, pending, or a
  thing never presented. Conditionally decided, repeatedly
  presented, interrupted, resumed, left, opted out, superseded on appeal,
  superseded, undetermined, unreported, replaced, and not
  applicable are further distinct facts. Each is named in
  words and never collapsed into one badge, toast, dash,
  disabled control, or error signal. A verdict is never
  merely hidden, preselected, required, resolved, or absent,
  verdict, consent, or refusal is never inferred from
  silence, a timeout, or a vanished surface alone, and an
  operator inside a verdict is never the decider or owner
  by adjacency.
- **Source and freshness are stated in words, never silent
  verdict.** Every surface names its declaring source or
  rule, submitter, decider, subject, proposal identity, decision
  scope, conditions, evidence, outcome, basis and uncertainty,
  scope and limits, the computed point, the freshness window
  and expiry, appeal/supersession, risks and warnings, the commit path,
  the cancel path, proof of non-commit, the owner, the
  residual obligation, the verifier, the presentation time,
  and what the verdict does not cover beside the control, in
  FA and EN. Latin technical values, times, and dates sit in
  `<bdi>`; counts, durations, and identifiers are never
  mirrored or reordered, and FA Jalali and EN Gregorian dates
  are never interchanged silently. Verdict that cannot name
  its source or rule, decider, decision scope, conditions,
  evidence, and freshness is not presented as verdict.
- **Decision scope, conditions, and exit are explicit.** Decision
  scope, conditions, evidence, outcome, and scope are different
  promises and are never interchanged: the surface states the
  subject, each condition decided and why it matters, each
  condition not decided, any basis offered and its uncertainty,
  which alternatives remain, what would withdraw, appeal, or
  supersede the verdict, what viewing, cancelling, and the
  direct path each cost, how long it stays valid, what
  completes arrival, and how the operator leaves, defers, or
  opts out of the class. Using the direct path from verdict
  is costless unless Backend publishes a real consequence in
  words; a stored flag never converts viewing into completion,
  verdict, or consent; and verdict is never presented as the
  commit itself unless a commit is declared.
- **Scheduling, pending, and expiry are not verdict.** A
  scheduled restart or backup, a pending, Waiting, or queued
  label, a preselected default, timer expiry, queue eviction,
  re-render hiding, navigation away, and loss of focus happen
  without transparent verdict and are named as such, never as
  a verdict or acknowledged. An error or action prompt that
  must be seen follows the feedback standard and is not hidden
  into silence; where verdict is allowed, every alternative
  remains reachable by a named path of equal dignity.
- **Cancelling and opting out survive the verdict.** View,
  cancel, leave, defer, appeal, and opt-out paths are named
  before commit, remain reachable by keyboard, and carry equal
  dignity; none is hidden, shamed, or made costlier than using
  the verdict. Focus after any choice lands on the subject or
  a named successor, never on the document body by accident,
  and the result, including any scope or opt-out state, is
  announced in words.
- **Proposal integrity and non-interference.** Every verdict
  names its subject element or region in words, why it is
  shown, what the operator should notice, and what result is
  expected; submitter, decider, subject, and proposal identity
  are stated in words, never by glyph, colour, position, icon,
  or separator alone, a verdict never commits while the
  operator is merely viewing, scrolling, or copying unless that
  commit is the declared variant, never overrides a browser or
  operating-system chord silently, never traps focus, never
  blocks the underlying task beyond the declared modal
  behaviour, and never activates, edits, submits, or deletes
  beyond the named commit on the operator's behalf. A missing,
  hidden, moved, disabled, or re-rendered subject pauses or
  ends the verdict in words with a named alternative or exit
  path, never silently substitutes an unrelated proposal or
  claims the change was applied. Cancelling, expiring, or
  revoking restores the named prior value, focus, scroll, and
  selection, or states in words what could not be restored,
  and a conflict with a newer proposal is named in words before
  either verdict is presented as current.
- **Identity, staleness, and persistence are explicit.** Every
  verdict names its proposal identity, subject, submitter,
  decider, decision scope, conditions, and outcome in words,
  scope, origin, persistence scope, and version; staleness from
  a newer current state, a changed input, or an expired
  freshness window is named in words before the verdict is
  presented as committable, and the resolution — refresh, keep
  viewing read-only, or cancel — is the operator's named
  choice, never silent last-write-wins. Viewing, refreshing,
  cancelling, revoking, and committing each state what changes,
  what is removed, what remains reachable by the direct path,
  and how the prior state is restored, before commit; an
  verdict that cannot persist where it claims to persist is
  named session-only in words, never presented as saved.
- **Verdict, commit, and undo are explicit.** Verdict names
  the subject, proposal identity, decision scope, conditions,
  evidence, outcome, risks, scope, freshness, expiry,
  appeal/supersession, and cancel path before commit, and states in
  words that deciding does not apply the change. Commit
  applies exactly the decided proposal identity inside the
  decided scope and conditions, or names in words that it
  recomputed a different proposal and decides that difference
  first; commit is atomic for the named change: either the
  proposed state and its conflict resolution take effect
  together with proof, or the prior state remains exactly in
  force and the failure is named in words; a partial write is
  never presented as a verdict. Undo restores the exact prior
  state, scope, focus, scroll, and selection, or states in
  words what could not be restored, and reset and import each
  name every value they remove or replace before commit.
- **Keyboard, touch, direction, and forced-colors.** Verdict
  controls are reachable and operable by keyboard, are
  discoverable beside the subject they decision, Escape behaviour
  is declared per variant and never silently commits, decides,
  rejects, or decides the subject, and touch targets keep the
  32px floor and 44px preferred size. Visual, DOM, tab, and
  assistive order agree in FA/RTL and EN/LTR, with decision scope
  before conditions before outcome in both directions and
  notation that does not reverse subject and decider silently.
  In forced-colors, decider, subject, and outcome identity and
  state survive in system colours and words; under
  reduced-motion, verdict still happens without moving content
  or implying a decision that did not happen.

## 4. Proposal gate

Every verdict change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why review,
preview, confirmation, validation, a test, a diff, a plan, a
state word, an error label, a recommendation, a default,
scheduling, or direct labelling cannot carry the meaning as
well; the declaring source or rule, submitter, decider,
subject, proposal identity, decision scope, conditions, evidence,
outcome, basis and uncertainty, freshness and expiry,
appeal/supersession, scope, limits, risks and warnings, commit path,
cancel path, proof of non-commit, owner, residual obligation,
exit, verification anchor, and consequence semantics as
published by Backend, including what happens on silence,
cancelling, failure, compromise, loss, expiry, appeal/supersession,
replacement, partial or conditional verdict, interrupted,
left, or opted-out verdict, and escalation and when the
verdict takes effect; the variant and its control pattern and
verdict/partial-verdict/not-an-verdict standard; the
surfaces and sections affected; the declaring source or rule,
submitter, decider, subject, proposal identity, decision scope,
point, scope, and call-site denominator counted on merged
`dev` before the change, script-injected markup included;
verdict wording in FA and EN; truncation, wrap, and scroll
behaviour; direction behaviour in FA/RTL and EN/LTR; the
executing and accepting owners; the single denominator that
will move; and the rollback, which is the exact merge commit
to revert. A record missing any field is returned, not
accepted. Repurposing verdict to fake a decision, hide a
still-open thing, widen the decision silently, exceed the scope
limit, preselect an option, shame or obstruct the direct path,
shrink the residual obligation silently, bypass a safety
check, or carry state is forbidden. No data, threshold, point,
or effect is invented here; a still-open claim stays unbuilt.
An assessment without a manager verdict changes nothing and
receives no credit; a pending pull request never moves a
tally.

## 5. Verdict verification, every change

Verdict is per subject and point, never per prompt in
isolation, in FA and EN, light and dark.
- Every verdict answer actually takes effect with its
  declared variant and semantics: the declared declaring source
  or rule, submitter, decider, subject, proposal identity,
  decision scope, conditions, evidence, outcome, basis and
  uncertainty, freshness and expiry, appeal/supersession, scope, limits,
  risks and warnings, commit path, cancel path, proof of
  non-commit, owner, residual obligation, and verification are
  present at that call site, verified in the rendered layout,
  not assumed from the control name.
- The result is announced with its declaring source or rule,
  subject, decider, outcome, and point; verdict, partial
  verdict, and not a verdict read in words, and empty,
  loading, and failed states are named, never an unpresented
  thing dressed as a verdict or an expired toast dressed as
  a verdict, a bare dash, a hidden hint, or a silently
  swallowed read.
- A destructive act from the verdict is provably stated before
  commit with focus on Cancel, including the downstream
  residual obligation, and a still-open thing provably names
  its standing and point beside the control.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, verdict
  order stays subject to decider to decision scope to conditions
  to outcome, and no verdict/open, decider/subject,
  scope/outcome, or scope/elapsed pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no declaring source or
  rule, submitter, decider, subject, proposal identity, decision
  scope, scope, point, evidence, consequence, or action is
  hidden, clipped, or pushed into page horizontal scroll, and
  actions keep the 32/44 floors.
- Decider, subject, and outcome read from words beside the
  verdict; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; verdict controls are
  reachable by keyboard with effect and point announced, Escape
  and close do not silently commit, approve, reject, opt out,
  or decide the subject, a destructive edit confirms with focus
  on Cancel, and the verdict change never strands focus or
  removes its value.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion, verdict
  transitions still without moving content.
A surface that cannot be verified is recorded as unverified
with its owner and next step, never rounded up to a pass.
Green CI alone is never verdict acceptance, and code reading
alone never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the denominator counted on merged `dev`, script literals and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the variant, control pattern, and state standard before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared verdict treatment and the pilot surface in one pull request per subject branch, titled with name and role; Frontend #2 adopts in its own sections. Variant, semantics, effect, and parity change together, never the surface now and parity later.
4. **Verify** — QA re-checks every named surface by keyboard, in forced-colors, across collapse widths and both directions; the denominator never silently shrinks, and a removed dialect needs scripted proof of no consumption on the merged tree, including dynamically built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard result; the manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are re-measured on the same denominators; screenshots are re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 decided `state.*` keys
  and exact FA/EN text of #77 are the single source for state
  text. No parallel system, synonymous key, or new hardcoded
  text may be created. Implementation wires the same 62 keys,
  adds `tuNoVitals` with the decided #200 text, and removes
  the 29 dead keys only after proof of no consumption, with
  tests. Frontend #1 and Frontend #2 execute in their own
  sections; UI/UX owns text and acceptance; QA verifies. Zero
  of 62 keys are wired today. Verdict state and empty text
  follow the same standard; no verdict word is baked into
  markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. The verdict surface
  inside that drawer follows this process, and closing the
  drawer returns focus to the invoking action. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No verdict change waives either gate; a
  destructive verdict action still confirms with focus on
  Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold or point is invented;
  D3/D12/Q1 require Backend/QA evidence, so no verdict surface
  labels a thing a verdict, urgent, scarce, or socially
  proven from an invented presentation-point comparison, and no
  bulk-action verdict pattern is introduced under D1.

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
one verdict score. The verdict change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
decider and subject identity in words, C4 declaring source
or rule, submitter, decider, subject, proposal identity,
decision scope, conditions, evidence, outcome, basis and
uncertainty, freshness and expiry, appeal/supersession, scope, limits,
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
the only pass; family and semantics, decider and subject
identity, declaring source or rule, proposal identity, decision
scope, conditions, evidence, outcome, basis and uncertainty,
freshness and expiry, appeal/supersession, scope, limits, risks, commit
and cancel paths, proof of non-commit, owner, residual
obligation and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because the
doctor badges, diagnosis cards, and gate labels read in
words while declaring source or rule, submitter, decider,
subject, proposal identity, decision scope, conditions, evidence,
outcome, freshness, expiry, appeal/supersession, scope, limits, risks,
commit path, cancel path, proof of non-commit, owner, and
residual obligation never appear together, with unknown,
loading, and failed collapsed into absences and no
forced-colors layer, while both P0 gates and screenshot
evidence fail in every section. Screenshots are **0/108**; no
section acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| VRD1 | Manager verdict adopting this verdict process | Manager, UI/UX |
| VRD2 | One verdict family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| VRD3 | Declaring source or rule, submitter, decider, subject, proposal identity, decision scope, conditions, evidence, outcome, basis and uncertainty, freshness and expiry, appeal/supersession, scope, limits, risks and warnings, commit path, cancel path, proof of non-commit, owner, residual obligation, exit, verification, and consequence declared for every variant, FA and EN | Frontend #1, Backend |
| VRD4 | Decider, subject, and outcome in words beside the subject, never silent verdict or a collapsed verdict label | Frontend #1, QA |
| VRD5 | Unknown, loading, and failed verdict states named, outcome recorded or not | Frontend #2, Backend |
| VRD6 | Direction parity visual/DOM/tab/assistive, subject-to-decider-to-decision-scope-to-conditions-to-outcome order both directions | Frontend #2, UI/UX |
| VRD7 | One control pattern per variant, consequence and exit before commit, focus survival | Frontend #1, QA |
| VRD8 | Verdict state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| VRD9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| VRD10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next verdict, review, preview,
confirmation, validation, test, simulation, dry-run, diff,
plan, apply, commit, save, undo, rollback, restore, backup,
update, credential, capture, remapping, keybinding, shortcut,
command palette, navigation, dialog, drawer, toast, banner, or
feedback change so variant, declaring source or rule,
submitter, decider, subject, proposal identity, decision scope,
conditions, evidence, outcome, basis and uncertainty, freshness
and expiry, appeal/supersession, scope, limits, risks and warnings,
commit path, cancel path, proof of non-commit, owner, and
residual obligation apply from the start. It takes its exact
place after a fresh manager verdict; the design-docs index
update remains last, after a recount.
