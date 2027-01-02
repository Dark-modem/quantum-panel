# Review process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (review presentation, naming,
reviewer and subject identity, criteria and findings
presentation, outcome wording, keyboard and touch behaviour,
and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every review relied on by an operator — the governed judgement
of a named proposal, candidate, change, or artefact against
named criteria by a named reviewer, recording named findings
and a named outcome before any commit it may gate, while
committing nothing itself and leaving an equivalent direct
path available where one exists — and proof it was a review
rather than a preview, confirmation, validation, test,
simulation, dry run, approval, verdict, audit, acceptance,
sign-off, apply, commit, save, diff, plan, recommendation,
default, pending state, or silent steering: the declaring
source or rule, reviewer, subject, proposal identity,
criteria, evidence examined, findings, outcome, scope and
limits, freshness and expiry, risks and warnings, commit and
cancel paths, proof nothing was committed by reviewing, and
partial, conditional, repeated, interrupted, superseded,
stale, or never-established state. It is distinct from
preview, confirmation, validation, testing, simulation, dry
run, diff, plan, approval, verdict, audit, acceptance,
sign-off, apply, commit, save, undo, rollback, restore,
screenshot, thumbnail, recommendation, suggestion, default,
mandate, consent, permission, dismissal, deferral, reminder,
notification, scheduling, expiry, and deletion: a preview
renders a proposal read-only, confirmation authorises it,
validation checks it against rules, a test exercises a real
path, a simulation models behaviour, a dry run executes the
planning path without applying, a diff lists differences, a
plan orders intended actions, approval grants permission to
proceed, a verdict is the final deciding judgement, an audit
examines records after the fact, acceptance accepts a
delivered result, sign-off formally closes a gate, apply and
commit change state, save persists a value, undo reverses a
commit, rollback returns to a prior version, a screenshot
records pixels, a recommendation ranks an option, a default
pre-selects it, consent grants permission, a reminder
re-presents an obligation, scheduling creates planned work,
and expiry ends a surface by time, while a review only judges
the named proposal against the named criteria and records
findings and an outcome, without itself rendering the
proposal as live state, authorising, validating, testing,
applying, saving, discharging the underlying obligation,
changing the default, narrowing the alternatives, or raising
the price of the direct path — its exact declaring source or
rule, reviewer, subject, proposal identity, criteria,
evidence, findings, outcome, basis and uncertainty,
freshness, scope, limits, expiry, risks, commit path, cancel
path, quantifier (this one, each, both, all, or none), proof
nothing was committed, owner, residual obligation, exit, and
what it does not cover. A scene labelled review, a facts
grid, a summary row list, a release-notes box, or a candidate
held in a variable with no declaring source, reviewer,
criteria, findings, outcome, and freshness is never by itself
a governed review; a confirmation dialog is authorisation
rather than review, a validation message is a rule result, a
connection test is a test, a dry-run diff is a dry run, an
Apply or Confirm button is commit, a checksum or signature
check is verification of identity rather than judgement of
merit, a preselected option is a default, a ranked preferred
option is a recommendation, closing a dialog or pressing
Cancel is decline or dismissal, a toast timing out is expiry,
a scheduled restart or backup is scheduling, a Waiting label
is pending, silence is never consent, approval, or refusal,
and a disabled or absent control is never by itself a
review. Review never commits the change it judges, never
re-shows a password, token, recovery code, or other secret as
part of the evidence, and never lets a destructive,
irreversible, credential, or server-token change proceed
from review without the same confirmation, focus on Cancel,
and Backend safety check as its direct path; a review that
would do so directly is not a review variant and is forbidden
under this process. An operator can review a proposal and
leave every value unchanged, cancel or let a review expire
with the prior state exactly in force, and commit from one
surface without downstream consumers changing; absence of a
review statement is never proof that anything was proposed,
judged, approved, applied, scheduled, or still open unless
the source, subject, scope, point, and denominator are named.
Two review claims derived from one render, save, or push are
never independent claims. A private key, token, recovery
code, or secret beside the review result is never review text
and is never re-shown. It changes no surface, implements
nothing, waives no gate, and claims no sign-off. Open pull
requests are pending and receive no credit; only merged `dev`
evidence counts.
Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md), [responsive
layout](responsive-layout-standard.md), [navigation shell](navigation-shell-standard.md), [keyboard and focus audit](keyboard-focus-audit.md),
[component inventory](component-inventory.md), [modal and dialog](modal-dialog-standard.md), [open design decisions](open-design-decisions.md),
and [state copy FA/EN](state-copy-fa-en.md).

A review is distinct from capture, shortcut, keybinding,
remapping, reset, unbind, and import as well: capture records
a candidate input, a shortcut invokes a named action from a
named chord, a keybinding is the persistent declared mapping,
a remapping is the governed transition of that mapping, reset
restores a declared default set, unbind removes a mapping,
and import adopts a mapping from another profile, while a
review is the bounded judgement itself — declaring source or
rule, reviewer, subject, proposal identity, criteria,
evidence, findings, outcome, freshness and expiry, risks and
warnings, commit path, cancel path, and proof of what was and
was not committed — that ends in exactly one of outcome
recorded, cancelled, expired, or superseded. A rendered
summary proves at most what the named source computed at the
named point, never a committed value, consent, approval,
validation pass, test pass, or conflict resolution; review
never executes the action it judges, never traps the operator
without a named cancel that works by keyboard, touch, and
pointer, never hides a finding outside its declared scope,
and a cancelled, expired, or superseded review leaves the
prior state exactly in force and says so in words. A review
that would render a secret, or commit a destructive,
irreversible, credential, or server-token change without the
same confirmation, focus on Cancel, and Backend safety check
as its direct path, is not a review variant and is forbidden.
The review state is announced in words and to assistive
technology when it opens, when its proposal or findings
change, and when it ends, never by colour, pulsing, or
position alone, and focus returns to the named invoking
control on every exit.

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Review presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared review treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Declaring source or rule, reviewer, subject, proposal identity, criteria, evidence, findings, outcome, basis and uncertainty, freshness and expiry, scope, limits, risks and warnings, commit and cancel semantics, proof of non-commit, owner, residual obligation, exit, verification, and consequence semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception, and no reviewer is the
sole judge of its own proposal where a separate reviewer is
declared. QA only verifies and does not own a fix. UI/UX does
not implement panel code unless a manager task explicitly
expands scope. Backend publishes the declaring source or
rule, reviewer, subject, proposal identity, criteria,
evidence, findings, outcome, basis and uncertainty, freshness
and expiry, scope, limits, risks and warnings, commit and
cancel semantics, proof of non-commit, owner, residual
obligation, exit, and verification; UI/UX states how that
review is presented, named, and reached. Neither may invent
the other's half: the review surface never states a finding,
outcome, freshness, risk, or completion Backend did not
publish, and no review is derived from a failed fetch, a
timeout, a disabled control, a raw error string, or a guess
that silence means consent, approval, refusal, or
indifference. Credential and server-token review semantics
stay with DevOps; Backend publishes the operator-facing
review fact, and no review of a credential or server-token
change without its full direct-path confirmation is offered
at all.

## 2. Review on merged `dev` today

No governed operator review family ships, and no surface
declares a bounded judgement with reviewer, criteria,
evidence, findings, outcome, freshness, expiry, and proof of
non-commit together; the word is rebuilt per surface under
competing meanings. In the twenty-one panel script, markup,
and style files on merged `dev`, the substring `review`
appears 154 times (including the seven `preview` occurrences
inside it), `confirm` 164 times, `approve` once, `approval`
zero, `reject` 38 times, `verdict` 24 times, `audit` 67
times, `accept` 27 times, `decline` zero, `assess` zero,
`sign-off` and `signoff` zero, `validate` 20 times,
`dry-run` twice, `pending` 68 times, and `forced-colors` and
`aria-keyshortcuts` zero. Whether a surface is a review,
preview, confirmation, validation, or commit is carried by
handler choice and adjacency, and no surface names the
declaring source or rule, reviewer, subject, proposal
identity, criteria, evidence, findings, outcome, basis and
uncertainty, freshness, expiry, scope, limits, risks, commit
path, cancel path, proof of non-commit, owner, residual
obligation, and what the review does not cover beside the
control.
The panel-update review dialog is the clearest would-be
review grammar and still declares no review. Every install
and channel switch goes through it (`app.js:5251`): the
channel path lists installed and target version, target
channel, asset, OS and arch, SHA-256, and expected downtime
(`app.js:5260-5268`), warns that beta and dev builds may be
less stable (`app.js:5269-5271`), and focuses Cancel
(`app.js:5277`); the legacy path lists installed and target
version and channel, classification, artifact verification,
configuration kept untouched, automatic rollback, downtime,
and tunnel agents kept running (`app.js:5291-5301`), shows
release notes or their absence (`app.js:5307-5311`), records
that exactly the reviewed version is installed
(`app.js:5316`), and focuses Cancel (`app.js:5318`), inside
one dialog whose footer is Cancel beside Confirm update
(`index.html:3533-3546`). Yet no surface names the reviewer,
the criteria judged, findings per criterion, an outcome
distinct from pressing Confirm, when the evidence was
computed, when the review expires, or proof that viewing it
committed nothing, so review, preview, and confirmation share
one dialog.
Wizard review scenes form a second grammar, review, preview,
and commit fused. The tunnel wizard's third step draws what
will be made as it will run under a `preview` label and lists
direction, wire, domain, disguise, ports, and tunnel port
beside Back and Save and restart or Create the tunnel
(`app.js:7525-7549`); the topology wizard renders review rows
for topology, type, name, addresses, transport, and ports
(`topology.js:2124-2155`); the setup wizard's seventh step is
review plus create, tabulating pairs, tunnels, engines, and
forwards beside Create (`wizard.js:562-591`); and the tunnel
wizard summarises topology, both sides, engine, method,
parameter count, and enabled state through review rows, with
secrets counted as set and never shown (`meshtabs.js:2095-2122`).
Yet no surface names criteria, findings, a reviewer, an
outcome short of creating, what remains unjudged, or when the
summary goes stale, so review, summary, and commit share one
step.
The agent signed-candidate review forms a third grammar,
review, confirmation, and queueing fused. The row action
reviews only that agent's signed channel candidate, with
manual version or URL entry kept a separate legacy action
(`meshtabs.js:3406-3407`); the dialog shows reported and
target version in `<bdi>`, a status line, and Manual update,
Check again, Confirm update, and Cancel
(`meshtabs.js:3413-3425`); the reviewed candidate is held,
cleared on re-check, and Confirm stays disabled until a
candidate is reviewed (`meshtabs.js:3430-3458`); confirming
re-checks channel and freshness before posting, and success
is queued with no optimistic version swap — only subsequent
agent reports say what is running (`meshtabs.js:3463-3478`).
Yet no surface names the reviewer, criteria beyond signature
and freshness, findings, an outcome record, expiry, or what
the review does not cover, and it renders in the second
`.mtb-modal` system rather than the sole `.ent-modal`, so
review, identity verification, and confirmation share one
dialog.
Persian rendering forms a fourth grammar, two words and no
outcome vocabulary. Review renders as both «بازبینی» and
«بررسی» across the update strings (`i18n-fa.js:2349`,
`2363-2366`, `2951`) and the wizard dictionary
(`wizard.js:57`), while preview is «پیش‌نمایش»
(`i18n-fa.js:2882`). Yet no surface names a governed FA/EN
vocabulary for findings or outcomes — approved, changes
requested, rejected, deferred, expired — so the same act
reads as inspection in one place and judgement in another.

## 3. The review contract

- **Review must earn its place.** The review surface is
  presented only when it names a real, Backend-published
  declaring source or rule, reviewer, subject, proposal
  identity, criteria, evidence, findings, outcome, basis and
  uncertainty, freshness and expiry, scope, limits, risks and
  warnings, commit path, cancel path, proof of non-commit,
  owner, residual obligation, exit, verifier, verification,
  and consequence, and a manager verdict records why that
  variant, rather than preview, confirmation, validation, a
  test, a diff, a plan, a state word, an error label, a
  recommendation, a default, scheduling, or direct labelling,
  carries the meaning. Review never creates urgency,
  scarcity, social proof, a finding, consent, approval, or a
  completed change Backend did not publish, never moves the
  operator by itself, never changes a default or preselects
  an option, never substitutes for a heading, caption, or
  empty state, and operational status is never carried by
  review alone. Inventing the review dialect per section, and
  calling preview, confirmation, validation, testing,
  simulation, dry run, diff, plan, approval, verdict, audit,
  acceptance, sign-off, apply, commit, save, undo, rollback,
  restore, screenshot, thumbnail, recommendation, suggestion,
  default, mandate, consent, dismissal, scheduling, pending,
  expiry, and silence the same review without declared
  semantics, are forbidden. Dark patterns are forbidden:
  confirm-shaming, false urgency or scarcity, invented social
  proof, hidden or unequal alternatives, preselection,
  obstruction, nagging past the scope limit, and making the
  direct path costlier than using the review.
- **One family, named variants, declared semantics.** Review
  is exactly one of: proposal review judging a named proposal
  against named criteria with findings and an outcome; change
  review judging a named difference before commit; candidate
  review judging a named signed or versioned candidate;
  artefact review judging a named generated value or document
  before copy, download, or commit; scene review judging how
  a named subject would run, labelled as proposal rather than
  live state; no-review (no judgement may be recorded before
  commit, named in words rather than hiding the path); stale
  or superseded review; partial review; conditional review;
  repeated review; disabled or opted-out review; declared not
  review — preview, confirmation, validation, test,
  simulation, dry run, diff, plan, approval, verdict, audit,
  acceptance, sign-off, apply, commit, save, undo, rollback,
  restore, screenshot, thumbnail, recommendation, suggestion,
  default, mandate, consent, permission, reminder,
  notification, dismissal, deferral, or scheduling; or
  internal handling declared as not review (pending, hold,
  timer expiry, queue eviction, re-render hiding, failure,
  timeout, or silence). A review that would commit a
  destructive, irreversible, credential, or server-token
  change without the same confirmation and Backend safety
  check as its direct path, or render a secret, is not a
  variant and is forbidden. Each variant states its declaring
  source or rule, reviewer, subject, proposal identity,
  criteria, evidence, findings, outcome, basis and
  uncertainty, freshness and expiry, scope, limits, risks and
  warnings, commit path, cancel path, proof of non-commit,
  owner, residual obligation, exit, and verification in the
  same declaration, and is never a second badge, toast, or
  bare dash in review clothing.
- **Review never shrinks silently.** Review about one subject
  never by itself discharges the wider question: every review
  names which subject is judged, which criteria were checked,
  which were not, which alternatives remain open now, what
  the direct path costs (nothing, unless Backend publishes
  otherwise), and who still owes any residual obligation;
  partial review is named partial in words, and a downstream
  acknowledgement never discharges an upstream residual
  obligation early. Review wider than the declared scope,
  presented past its expiry, or naming an outcome outside the
  published limit is exceeded or still open, named in words,
  and never silently clamped, extended, or repeated.
- **Review, partial review, and not a review are three
  facts.** Review names a named declaring source or rule
  transparently stating criteria, evidence, findings, and
  outcome for the named subject inside its scope, limits, and
  freshness window, with alternatives and the direct path
  still available; partial review names the part judged and
  the part explicitly not judged, opaque, or still open; and
  not a review names preview, confirmation, validation, a
  test, simulation, dry run, diff, plan, approval, verdict,
  audit, acceptance, sign-off, apply, commit, save, undo,
  rollback, screenshot, thumbnail, recommendation, suggestion,
  default, mandate, consent, reminder, notification,
  dismissal, expiry, scheduling, pending, or a thing never
  presented. Conditionally a review, repeatedly presented,
  interrupted, resumed, left, opted out, superseded,
  undetermined, unreported, replaced, and not applicable are
  further distinct facts. Each is named in words and never
  collapsed into one badge, toast, dash, disabled control, or
  error signal. A review is never merely hidden, preselected,
  required, resolved, or absent, consent, approval, or
  refusal is never inferred from silence, a timeout, or a
  vanished surface alone, and an operator inside a review is
  never the reviewer or owner by adjacency.
- **Source and freshness are stated in words, never silent
  review.** Every surface names its declaring source or rule,
  reviewer, subject, proposal identity, criteria, evidence,
  findings, outcome, basis and uncertainty, scope and limits,
  the computed point, the freshness window and expiry, risks
  and warnings, the commit path, the cancel path, proof of
  non-commit, the owner, the residual obligation, the
  verifier, the presentation time, and what the review does
  not cover beside the control, in FA and EN. Latin technical
  values, times, and dates sit in `<bdi>`; counts, durations,
  and identifiers are never mirrored or reordered, and FA
  Jalali and EN Gregorian dates are never interchanged
  silently. Review that cannot name its source or rule,
  reviewer, criteria, evidence, and freshness is not
  presented as review.
- **Criteria, scope, and exit are explicit.** Criteria,
  evidence, findings, outcome, condition, and scope are
  different promises and are never interchanged: the surface
  states the subject, each criterion checked and why it
  matters, each criterion not checked, any basis offered and
  its uncertainty, which alternatives remain, what would
  withdraw or supersede the review, what viewing, cancelling,
  and the direct path each cost, how long it stays valid,
  what completes arrival, and how the operator leaves, defers,
  or opts out of the class. Using the direct path from review
  is costless unless Backend publishes a real consequence in
  words; a stored flag never converts viewing into completion,
  approval, or consent; and review is never presented as the
  decision itself unless a verdict is declared.
- **Scheduling, pending, and expiry are not review.** A
  scheduled restart or backup, a pending or Waiting label, a
  preselected default, timer expiry, queue eviction, re-render
  hiding, navigation away, and loss of focus happen without
  transparent review and are named as such, never as a review
  or acknowledged. An error or action prompt that must be
  seen follows the feedback standard and is not hidden into
  silence; where review is allowed, every alternative remains
  reachable by a named path of equal dignity.
- **Cancelling and opting out survive the review.** View,
  cancel, leave, defer, and opt-out paths are named before
  commit, remain reachable by keyboard, and carry equal
  dignity; none is hidden, shamed, or made costlier than using
  the review. Focus after any choice lands on the subject or
  a named successor, never on the document body by accident,
  and the result, including any scope or opt-out state, is
  announced in words.
- **Proposal integrity and non-interference.** Every review
  names its subject element or region in words, why it is
  shown, what the operator should notice, and what result is
  expected; reviewer, subject, and proposal identity are
  stated in words, never by glyph, colour, position, icon, or
  separator alone, a review never commits while the operator
  is merely viewing, scrolling, or copying unless that commit
  is the declared variant, never overrides a browser or
  operating-system chord silently, never traps focus, never
  blocks the underlying task beyond the declared modal
  behaviour, and never activates, edits, submits, or deletes
  beyond the named commit on the operator's behalf. A missing,
  hidden, moved, disabled, or re-rendered subject pauses or
  ends the review in words with a named alternative or exit
  path, never silently substitutes an unrelated proposal or
  claims the change was applied. Cancelling or expiring
  restores the named prior value, focus, scroll, and
  selection, or states in words what could not be restored,
  and a conflict with a newer proposal is named in words
  before either review is presented as current.
- **Identity, staleness, and persistence are explicit.** Every
  review names its proposal identity, subject, reviewer,
  criteria, and outcome in words, scope, origin, persistence
  scope, and version; staleness from a newer current state, a
  changed input, or an expired freshness window is named in
  words before the review is presented as committable, and
  the resolution — refresh, keep viewing read-only, or cancel
  — is the operator's named choice, never silent
  last-write-wins. Viewing, refreshing, cancelling, and
  committing each state what changes, what is removed, what
  remains reachable by the direct path, and how the prior
  state is restored, before commit; a review that cannot
  persist where it claims to persist is named session-only in
  words, never presented as saved.
- **Review, commit, and undo are explicit.** Review names the
  subject, proposal identity, criteria, evidence, findings,
  outcome, risks, scope, freshness, and cancel path before
  commit, and states in words that reviewing does not apply
  the change. Commit applies exactly the reviewed proposal
  identity, or names in words that it recomputed a different
  proposal and reviews that difference first; commit is atomic
  for the named change: either the proposed state and its
  conflict resolution take effect together with proof, or the
  prior state remains exactly in force and the failure is
  named in words; a partial write is never presented as a
  review. Undo restores the exact prior state, scope, focus,
  scroll, and selection, or states in words what could not be
  restored, and reset and import each name every value they
  remove or replace before commit.
- **Keyboard, touch, direction, and forced-colors.** Review
  controls are reachable and operable by keyboard, are
  discoverable beside the subject they judge, Escape
  behaviour is declared per variant and never silently
  commits, ignores, or decides the subject, and touch targets
  keep the 32px floor and 44px preferred size. Visual, DOM,
  tab, and assistive order agree in FA/RTL and EN/LTR, with
  criteria before findings before outcome in both directions
  and notation that does not reverse subject and reviewer
  silently. In forced-colors, reviewer, subject, and outcome
  identity and state survive in system colours and words;
  under reduced-motion, review still happens without moving
  content or implying a decision that did not happen.

## 4. Proposal gate

Every review change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why preview,
confirmation, validation, a test, a diff, a plan, a state
word, an error label, a recommendation, a default,
scheduling, or direct labelling cannot carry the meaning as
well; the declaring source or rule, reviewer, subject,
proposal identity, criteria, evidence, findings, outcome,
basis and uncertainty, freshness and expiry, scope, limits,
risks and warnings, commit path, cancel path, proof of
non-commit, owner, residual obligation, exit, verification
anchor, and consequence semantics as published by Backend,
including what happens on silence, cancelling, failure,
compromise, loss, expiry, replacement, partial or conditional
review, interrupted, left, or opted-out review, and escalation
and when the review takes effect; the variant and its control
pattern and review/partial-review/not-a-review standard; the
surfaces and sections affected; the declaring source or rule,
reviewer, subject, proposal identity, criteria, point, scope,
and call-site denominator counted on merged `dev` before the
change, script-injected markup included; review wording in FA
and EN; truncation, wrap, and scroll behaviour; direction
behaviour in FA/RTL and EN/LTR; the executing and accepting
owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A record
missing any field is returned, not accepted. Repurposing
review to fake a decision, hide a still-open thing, widen the
review silently, exceed the scope limit, preselect an option,
shame or obstruct the direct path, shrink the residual
obligation silently, bypass a safety check, or carry state is
forbidden. No data, threshold, point, or effect is invented
here; a still-open claim stays unbuilt. An assessment without
a manager verdict changes nothing and receives no credit; a
pending pull request never moves a tally.

## 5. Review verification, every change

Review is per subject and point, never per prompt in
isolation, in FA and EN, light and dark.
- Every review answer actually takes effect with its declared
  variant and semantics: the declared declaring source or
  rule, reviewer, subject, proposal identity, criteria,
  evidence, findings, outcome, basis and uncertainty,
  freshness and expiry, scope, limits, risks and warnings,
  commit path, cancel path, proof of non-commit, owner,
  residual obligation, and verification are present at that
  call site, verified in the rendered layout, not assumed
  from the control name.
- The result is announced with its declaring source or rule,
  subject, reviewer, outcome, and point; review, partial
  review, and not a review read in words, and empty, loading,
  and failed states are named, never an unpresented thing
  dressed as a review or an expired toast dressed as a review,
  a bare dash, a hidden hint, or a silently swallowed read.
- A destructive act from the review is provably stated before
  commit with focus on Cancel, including the downstream
  residual obligation, and a still-open thing provably names
  its standing and point beside the control.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, review
  order stays subject to reviewer to criteria to findings to
  outcome, and no review/open, reviewer/subject,
  criteria/outcome, or scope/elapsed pair is silently
  reversed.
- At 1440/1024/768/375 and 200% zoom, no declaring source or
  rule, reviewer, subject, proposal identity, criteria,
  scope, point, evidence, consequence, or action is hidden,
  clipped, or pushed into page horizontal scroll, and actions
  keep the 32/44 floors.
- Reviewer, subject, and outcome read from words beside the
  review; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; review controls are
  reachable by keyboard with effect and point announced,
  Escape and close do not silently commit, ignore, opt out,
  or decide the subject, a destructive edit confirms with
  focus on Cancel, and the review change never strands focus
  or removes its value.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion, review
  transitions still without moving content.
A surface that cannot be verified is recorded as unverified
with its owner and next step, never rounded up to a pass.
Green CI alone is never review acceptance, and code reading
alone never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the denominator counted on merged `dev`, script literals and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the variant, control pattern, and state standard before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared review treatment and the pilot surface in one pull request per subject branch, titled with name and role; Frontend #2 adopts in its own sections. Variant, semantics, effect, and parity change together, never the surface now and parity later.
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
  of 62 keys are wired today. Review state and empty text
  follow the same standard; no review word is baked into
  markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. The review surface
  inside that drawer follows this process, and closing the
  drawer returns focus to the invoking action. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No review change waives either gate; a
  destructive review action still confirms with focus on
  Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold or point is invented;
  D3/D12/Q1 require Backend/QA evidence, so no review surface
  labels a thing a review, urgent, scarce, or socially proven
  from an invented presentation-point comparison, and no
  bulk-action review pattern is introduced under D1.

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
one review score. The review change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
reviewer and subject identity in words, C4 declaring source
or rule, reviewer, subject, proposal identity, criteria,
evidence, findings, outcome, basis and uncertainty, freshness
and expiry, scope, limits, risks and warnings, commit path,
cancel path, proof of non-commit, owner, residual obligation,
and named states stated, C5 direction and values honest in
FA/RTL and EN/LTR, C6 keyboard, touch, RTL, and forced-colors,
C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is
the only pass; family and semantics, reviewer and subject
identity, declaring source or rule, proposal identity,
criteria, evidence, findings, outcome, basis and uncertainty,
freshness and expiry, scope, limits, risks, commit and cancel
paths, proof of non-commit, owner, residual obligation and
named states, direction, and keyboard/touch/RTL/forced-colors
are partial because the update review dialog, wizard review
scenes, and the agent signed-candidate review read in words
while declaring source or rule, reviewer, subject, proposal
identity, criteria, evidence, findings, outcome, freshness,
expiry, scope, limits, risks, commit path, cancel path, proof
of non-commit, owner, and residual obligation never appear
together, with unknown, loading, and failed collapsed into
absences and no forced-colors layer, while both P0 gates and
screenshot evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or sign-off is
claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| RVW1 | Manager verdict adopting this review process | Manager, UI/UX |
| RVW2 | One review family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| RVW3 | Declaring source or rule, reviewer, subject, proposal identity, criteria, evidence, findings, outcome, basis and uncertainty, freshness and expiry, scope, limits, risks and warnings, commit path, cancel path, proof of non-commit, owner, residual obligation, exit, verification, and consequence declared for every variant, FA and EN | Frontend #1, Backend |
| RVW4 | Reviewer, subject, and outcome in words beside the subject, never silent review or a collapsed review label | Frontend #1, QA |
| RVW5 | Unknown, loading, and failed review states named, outcome recorded or not | Frontend #2, Backend |
| RVW6 | Direction parity visual/DOM/tab/assistive, subject-to-reviewer-to-criteria-to-findings-to-outcome order both directions | Frontend #2, UI/UX |
| RVW7 | One control pattern per variant, consequence and exit before commit, focus survival | Frontend #1, QA |
| RVW8 | Review state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| RVW9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| RVW10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next review, preview, confirmation,
validation, test, simulation, dry-run, diff, plan, apply,
commit, save, undo, rollback, restore, backup, update,
credential, capture, remapping, keybinding, shortcut, command
palette, navigation, dialog, drawer, toast, banner, or
feedback change so variant, declaring source or rule,
reviewer, subject, proposal identity, criteria, evidence,
findings, outcome, basis and uncertainty, freshness and
expiry, scope, limits, risks and warnings, commit path,
cancel path, proof of non-commit, owner, and residual
obligation apply from the start. It takes its exact place
after a fresh manager verdict; the design-docs index update
remains last, after a recount.
