# Sign-off process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (sign-off presentation, naming,
signer and subject identity, criteria, subject identity and
sign-off-scope presentation, outcome wording, keyboard and touch behaviour,
and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every sign-off relied on by an operator — the governed act by a named
signer signing off a named gate subject, change, or
section against named criteria and evidence, inside a named
scope and named conditions, with named residual defects and
residual obligation, recorded against the named gate it closes,
while committing nothing itself and leaving an equivalent
direct path available where one exists — and proof it was an
sign-off rather than a review, preview, confirmation,
validation, test, simulation, dry run, verdict, audit,
acceptance, consent, permission, apply, commit,
save, diff, plan, recommendation, default, pending state, or
silent steering: the declaring source or rule, submitter,
signer, subject, subject identity, sign-off scope,
conditions, evidence relied on, outcome, scope and limits,
freshness and expiry, revocation and re-sign-off path, risks and warnings,
commit and cancel paths, proof nothing was committed by
signing off, and partial, conditional, repeated, interrupted,
superseded, stale, revoked, or never-established state. It is
distinct from review, preview, confirmation, validation,
testing, simulation, dry run, diff, plan, approval, audit,
acceptance, consent, permission, apply, commit,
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
after the fact, a verdict finally judges a named question,
acceptance accepts a named delivered result, consent is the subject's own
agreement to be acted on, permission is a standing capability
held before any request, apply and commit change state, save
persists a value, undo reverses a commit, rollback returns to
a prior version, a screenshot records pixels, a
recommendation ranks an option, a default pre-selects it, a
reminder re-presents an obligation, scheduling creates
planned work, and expiry ends a surface by time, while an
sign-off only formally closes the named gate for the named subject inside
its named scope, without itself rendering it as live state,
judging beyond the named criteria, validating, testing,
applying, saving, merging, or discharging any
residual obligation it names,
changing the default, narrowing the alternatives, or raising
the price of the direct path — its exact declaring source or
rule, submitter, signer, subject, subject identity, sign-off
scope, conditions, evidence, outcome, basis and uncertainty,
freshness, scope, limits, expiry, revocation/re-sign-off, risks, commit
path, cancel path, quantifier (this one, each, both, all, or
none), proof nothing was committed, owner, residual
obligation, exit, and what it does not cover. A confirm
dialog, an unlock gesture, a consent note, a permission label,
or a queued state with no declaring source, signer, sign-off
scope, conditions, outcome, and freshness is never by itself
a governed sign-off; a confirmation dialog is the operator
authorising their own step rather than a second party
closing a gate, a review outcome is findings rather
tha sign-off, a verdict is the final judgement on a question, a validation message is a rule result, a
connection test is a test, a dry-run diff is a dry run, an
Apply or Confirm button is commit, a checksum or signature
check is verification of identity rather than permission, a
preselected option is a default, a ranked preferred option is
a recommendation, closing a dialog or pressing Cancel is
decline or dismissal, a toast timing out is expiry, a
scheduled restart or backup is scheduling, a Waiting or
queued label is pending, silence is never a sign-off, consent,
or refusal, and a disabled or absent control is never by
itself a sign-off or a rejection. Sign-off never commits
the change it signs off on, never re-shows a password, token,
recovery code, or other secret as part of the evidence, and
never lets a destructive, irreversible, credential, or
server-token change proceed from sign-off without the same
confirmation, focus on Cancel, and Backend safety check as
its direct path; a sign-off that would do so directly is not
a sign-off variant and is forbidden under this process. An
operator can hold a sign-off and leave every value unchanged,
cancel or let a sign-off expire or be revoked with the prior
state exactly in force, and commit from one surface without
downstream consumers changing; absence of a sign-off
statement is never proof that anything was requested,
signed off, not signed off, applied, scheduled, or still open unless
the source, subject, scope, point, and denominator are named.
Two sign-off claims derived from one render, save, or push
are never independent claims. A private key, token, recovery
code, or secret beside the sign-off result is never sign-off
text and is never re-shown. It changes no surface, implements
nothing, waives no gate, and claims no sign-off. Open pull
requests are pending and receive no credit; only merged `dev`
evidence counts.
Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md), [responsive
layout](responsive-layout-standard.md), [navigation shell](navigation-shell-standard.md), [keyboard and focus audit](keyboard-focus-audit.md),
[component inventory](component-inventory.md), [modal and dialog](modal-dialog-standard.md), [open design decisions](open-design-decisions.md),
and [state copy FA/EN](state-copy-fa-en.md).

Sign-off is distinct from capture, shortcut, keybinding,
remapping, reset, unbind, and import as well: capture records
a candidate input, a shortcut invokes a named action from a
named chord, a keybinding is the persistent declared mapping,
a remapping is the governed transition of that mapping, reset
restores a declared default set, unbind removes a mapping,
and import adopts a mapping from another profile, while an
sign-off is the bounded signing off act itself — declaring source or
rule, submitter, signer, subject, subject identity, sign-off
scope, conditions, evidence, outcome, freshness and expiry,
revocation/re-sign-off, risks and warnings, commit path, cancel path, and
proof of what was and was not committed — that ends in
exactly one of signed off, not signed off, cancelled, expired, revoked,
or superseded. A rendered summary proves at most what the
named source computed at the named point, never a committed
value, consent, sign-off, validation pass, test pass, or
conflict resolution; sign-off never executes the action it
signs off, never traps the operator without a named cancel that
works by keyboard, touch, and pointer, never hides a
condition outside its declared scope, and a cancelled,
expired, revoked, or superseded sign-off leaves the prior
state exactly in force and says so in words. A sign-off that
would render a secret, or commit a destructive, irreversible,
credential, or server-token change without the same
confirmation, focus on Cancel, and Backend safety check as
its direct path, is not a sign-off variant and is forbidden.
The sign-off state is announced in words and to assistive
technology when it opens, when its gate, subject, or conditions
change, and when it ends, never by colour, pulsing, or
position alone, and focus returns to the named invoking
control on every exit.

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Sign-off presentation, naming, visual acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared sign-off treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Declaring source or rule, submitter, signer, subject, subject identity, sign-off scope, conditions, evidence, outcome, basis and uncertainty, freshness and expiry, revocation/re-sign-off, scope, limits, risks and warnings, commit and cancel semantics, proof of non-commit, owner, residual obligation, exit, verification, and consequence semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner signs off its own exception, and no submitter is the
sole signer of its own gate where a separate signer
is declared. QA only verifies and does not own a fix. UI/UX
does not implement panel code unless a manager task
explicitly expands scope. Backend publishes the declaring
source or rule, submitter, signer, subject, gate-subject
identity, sign-off scope, conditions, evidence, outcome, basis
and uncertainty, freshness and expiry, revocation/re-sign-off, scope,
limits, risks and warnings, commit and cancel semantics,
proof of non-commit, owner, residual obligation, exit, and
verification; UI/UX states how that sign-off is presented,
named, and reached. Neither may invent the other's half: the
sign-off surface never states a sign-off, condition, outcome,
freshness, risk, or completion Backend did not publish, and
no sign-off is derived from a failed fetch, a timeout, a
disabled control, a raw error string, or a guess that silence
means sign-off, consent, refusal, or indifference. Credential
and server-token sign-off semantics stay with DevOps; Backend
publishes the operator-facing sign-off fact, and no sign-off
of a credential or server-token change without its full
direct-path confirmation is offered at all.

## 2. Sign-off on merged `dev` today

No governed operator sign-off family ships, and no surface
declares a gate-closing act with gate, signer, subject
identity, criteria, evidence, outcome, residual defects,
freshness, expiry, revocation and re-sign-off, and proof of
non-commit together; the word is absent and its neighbours
are rebuilt per surface under competing meanings. In the
twenty-one panel script, markup, and style files on merged
`dev`, the substrings `sign-off`, `signoff`, and `sign off`
appear zero times, `signed` 49 times (including inside
`unassigned` and `assigned`), `signature` 16 times
(including error signatures and a stylesheet comment),
`accept` 27 times, `acceptance` twice, `approve` once,
`approval` and `approver` zero, `verdict` 24 times,
`review` 154 times, `confirm` 164 times, `audit` 67 times,
`consent` six times, `permission` eight times, `pending`
68 times, `gate` 19 times (including inside `aggregate`),
`verified` 37 times, `checksum` four times, and
`forced-colors` and `aria-keyshortcuts` zero. Whether a
surface is sign-off, artefact identity, a gate verdict,
verification, healthy state, or commit is carried by
handler choice and adjacency, and no surface names the
declaring source or rule, submitter, signer, gate, subject,
subject identity, criteria, evidence, findings, outcome,
residual defects, basis and uncertainty, freshness,
expiry, revocation and re-sign-off, scope, limits, risks,
commit path, cancel path, proof of non-commit, owner,
residual obligation, and what the sign-off does not cover
beside the control.
Signed artefacts form the first grammar, cryptographic
identity with no signer closing a gate. Signed core
binaries are what agents install (`app.js:604`,
`index.html:2098`), a missing target renders No signed
release (`app.js:4811`), the signed-binary store and
signed catalog stage releases the panel downloads,
verifies, and stores (`app.js:13610`, `app.js:13623`,
`app.js:13719`), manual upload requires a base64 ed25519
signature (`app.js:13878`, `app.js:14150-14158`,
`mesh.js:1435`), and an agent artifact must be https,
signed with the pinned update key, and built for that
agent architecture (`meshtabs.js:111`). Yet none of these
names a signer formally closing a named gate against
criteria, so artefact provenance and governed sign-off
share one word family.
Gate verdicts form the second grammar, eligibility and
sign-off fused. The tested-engine gate verdict for one
agent is carried as the server's `can_enable` and
`block_reason` (`app.js:12807-12811`), an agent that may
not install a core fresh gets its checkbox blocked with
that reason (`app.js:13056-13060`), and the mesh dialect
disables install with the block reason or an untested
label (`meshtabs.js:3179`, `meshtabs.js:3191`). Yet no
surface names who signed the gate off, against which
criteria and evidence, which residual defects remain, or
whether sign-off can be revoked, so may-proceed and
signed-off share one disabled control.
Verified and reviewed candidates form a third grammar,
evidence and sign-off fused. Checksum manifest and
signature are verified before install and a failed check
refuses the update (`app.js:5297`), a verified upgrade is
named same release family, strictly newer (`app.js:5287`),
an unverified update target stays disabled with its
reason in words (`app.js:5186-5187`), cleanup is
confirmed by both endpoints or named unverified while
waiting (`app.js:10216`), sha256 and ed25519 are verified
before anything is stored (`app.js:14166`), and one agent
row reviews only that agent's signed channel candidate
(`meshtabs.js:3406`). Yet no surface names which evidence
a signer relied on, which criteria it satisfied, which
residual defects were signed off with it, or how
re-sign-off is triggered, so verification, review, and
sign-off share one label.
Working and healthy badges form a fourth grammar, state
and sign-off fused. A doctor verdict of PASS renders
Working (`app.js:8434-8435`), a diagnosis with no
findings renders Everything checks out. The tunnel is
healthy. (`app.js:8293`), and overall health renders
Unknown, Not monitored, Healthy, Critical, or Warning
from open-alert counts alone (`app.js:12379-12389`).
Persian rendering uses امضا only for artefact and
certificate signing — self-signed IP certificate
(`i18n-fa.js:818`, `i18n-fa.js:1566`), no signed release
(`i18n-fa.js:2331`), checksum and signature verified
before install (`i18n-fa.js:2430`), and the required
manual-upload signature (`i18n-fa.js:3688`,
`i18n-fa.js:3701`, `i18n-fa.js:3705`) — while the only
Persian پذیرش is a navigation label (`i18n-fa.js:3525`),
so Persian has no governed FA/EN vocabulary for sign-off
outcomes — signed off, conditionally signed off, not
signed off, revoked, expired, superseded — and state,
verdict, and sign-off share one badge.

## 3. The sign-off contract

- **Sign-off must earn its place.** The sign-off surface is
  presented only when it names a real, Backend-published
  declaring source or rule, submitter, signer, subject,
  subject identity, sign-off scope, conditions, evidence,
  outcome, basis and uncertainty, freshness and expiry,
  revocation/re-sign-off, scope, limits, risks and warnings, commit path,
  cancel path, proof of non-commit, owner, residual
  obligation, exit, verifier, verification, and consequence,
  and a manager verdict records why that variant, rather than
  review, preview, confirmation, validation, a test, a diff,
  a plan, a state word, an error label, a recommendation, a
  default, scheduling, or direct labelling, carries the
  meaning. Sign-off never creates urgency, scarcity, social
  proof, a sign-off, consent, or a completed change Backend did
  not publish, never moves the operator by itself, never
  changes a default or preselects an option, never substitutes
  for a heading, caption, or empty state, and operational
  status is never carried by sign-off alone. Inventing the
  sign-off dialect per section, and calling review, preview,
  confirmation, validation, testing, simulation, dry run,
  diff, plan, approval, audit, verdict, acceptance, consent,
  permission, apply, commit, save, undo, rollback, restore,
  screenshot, thumbnail, recommendation, suggestion, default,
  mandate, dismissal, scheduling, pending, expiry, and
  silence the same sign-off without declared semantics, are
  forbidden. Dark patterns are forbidden: confirm-shaming,
  false urgency or scarcity, invented social proof, hidden or
  unequal alternatives, preselection, obstruction, nagging
  past the scope limit, and making the direct path costlier
  than using the sign-off.
- **One family, named variants, declared semantics.** Sign-off
  is exactly one of: gate sign-off formally closing a named
  gate for a named subject against named criteria inside a named scope;
  change sign-off closing a named gate for a named delivered difference;
  candidate sign-off closing a named gate for a named signed or versioned
  candidate; conditional sign-off closing a gate only while named
  conditions hold; partial sign-off closing a gate for a named part and
  explicitly not the rest; repeated or renewed sign-off;
  no-sign-off (no sign-off may be recorded for this result, named
  in words rather than hiding the path); stale, expired, or
  revoked sign-off; not-signed-off sign-off; disabled or
  opted-out sign-off; declared not sign-off — review, preview,
  confirmation, validation, test, simulation, dry run, diff,
  plan, approval, audit, acceptance, consent,
  permission, apply, commit, save, undo, rollback, restore,
  screenshot, thumbnail, recommendation, suggestion, default,
  mandate, reminder, notification, dismissal, deferral, or
  scheduling; or internal handling declared as not sign-off
  (pending, hold, timer expiry, queue eviction, re-render
  hiding, failure, timeout, or silence). A sign-off that
  would commit a destructive, irreversible, credential, or
  server-token change without the same confirmation and
  Backend safety check as its direct path, or render a secret,
  is not a variant and is forbidden. Each variant states its
  declaring source or rule, submitter, signer, subject,
  subject identity, sign-off scope, conditions, evidence,
  outcome, basis and uncertainty, freshness and expiry,
  revocation/re-sign-off, scope, limits, risks and warnings, commit path,
  cancel path, proof of non-commit, owner, residual
  obligation, exit, and verification in the same declaration,
  and is never a second badge, toast, or bare dash in sign-off
  clothing.
- **Sign-off never shrinks silently.** Sign-off for one
  subject never by itself discharges the wider question: every
  sign-off names which subject is signed off, which scope and
  conditions were signed off, which were not, which alternatives
  remain open now, what the direct path costs (nothing, unless
  Backend publishes otherwise), and who still owes any
  residual obligation; partial sign-off is named partial in
  words, and a downstream acknowledgement never discharges an
  upstream residual obligation early. Sign-off wider than the
  declared scope, presented past its expiry, or naming an
  outcome outside the published limit is exceeded or still
  open, named in words, and never silently clamped, extended,
  or repeated.
- **Sign-off, partial sign-off, and not a sign-off are three
  facts.** Sign-off names a named declaring source or rule
  transparently stating sign-off scope, conditions, evidence, and
  outcome for the named subject inside its scope, limits, and
  freshness window, with alternatives and the direct path
  still available; partial sign-off names the part signed off and
  the part explicitly not signed off, opaque, or still open; and
  not a sign-off names review, preview, confirmation,
  validation, a test, simulation, dry run, diff, plan, sign-off,
  audit, verdict, acceptance, consent, permission, apply,
  commit, save, undo, rollback, screenshot, thumbnail,
  recommendation, suggestion, default, mandate, reminder,
  notification, dismissal, expiry, scheduling, pending, or a
  thing never presented. Conditionally signed off, repeatedly
  presented, interrupted, resumed, left, opted out, revoked,
  superseded, undetermined, unreported, replaced, and not
  applicable are further distinct facts. Each is named in
  words and never collapsed into one badge, toast, dash,
  disabled control, or error signal. A sign-off is never
  merely hidden, preselected, required, resolved, or absent,
  sign-off, consent, or refusal is never inferred from
  silence, a timeout, or a vanished surface alone, and an
  operator inside a sign-off is never the signer or owner
  by adjacency.
- **Source and freshness are stated in words, never silent
  sign-off.** Every surface names its declaring source or
  rule, submitter, signer, subject, subject identity, sign-off
  scope, conditions, evidence, outcome, basis and uncertainty,
  scope and limits, the computed point, the freshness window
  and expiry, revocation/re-sign-off, risks and warnings, the commit path,
  the cancel path, proof of non-commit, the owner, the
  residual obligation, the verifier, the presentation time,
  and what the sign-off does not cover beside the control, in
  FA and EN. Latin technical values, times, and dates sit in
  `<bdi>`; counts, durations, and identifiers are never
  mirrored or reordered, and FA Jalali and EN Gregorian dates
  are never interchanged silently. Sign-off that cannot name
  its source or rule, signer, sign-off scope, conditions,
  evidence, and freshness is not presented as sign-off.
- **Sign-off scope, conditions, and exit are explicit.** Sign-off
  scope, conditions, evidence, outcome, and scope are different
  promises and are never interchanged: the surface states the
  subject, each condition signed off and why it matters, each
  condition not signed off, any basis offered and its uncertainty,
  which alternatives remain, what would withdraw, revoke, or
  supersede the sign-off, what viewing, cancelling, and the
  direct path each cost, how long it stays valid, what
  completes arrival, and how the operator leaves, defers, or
  opts out of the class. Using the direct path from sign-off
  is costless unless Backend publishes a real consequence in
  words; a stored flag never converts viewing into completion,
  sign-off, or consent; and sign-off is never presented as the
  commit itself unless a commit is declared.
- **Scheduling, pending, and expiry are not sign-off.** A
  scheduled restart or backup, a pending, Waiting, or queued
  label, a preselected default, timer expiry, queue eviction,
  re-render hiding, navigation away, and loss of focus happen
  without transparent sign-off and are named as such, never as
  a sign-off or acknowledged. An error or action prompt that
  must be seen follows the feedback standard and is not hidden
  into silence; where sign-off is allowed, every alternative
  remains reachable by a named path of equal dignity.
- **Cancelling and opting out survive the sign-off.** View,
  cancel, leave, defer, revocation, and opt-out paths are named
  before commit, remain reachable by keyboard, and carry equal
  dignity; none is hidden, shamed, or made costlier than using
  the sign-off. Focus after any choice lands on the subject or
  a named successor, never on the document body by accident,
  and the result, including any scope or opt-out state, is
  announced in words.
- **Delivered-result integrity and non-interference.** Every sign-off
  names its subject element or region in words, why it is
  shown, what the operator should notice, and what result is
  expected; submitter, signer, subject, and subject identity
  are stated in words, never by glyph, colour, position, icon,
  or separator alone, a sign-off never commits while the
  operator is merely viewing, scrolling, or copying unless that
  commit is the declared variant, never overrides a browser or
  operating-system chord silently, never traps focus, never
  blocks the underlying task beyond the declared modal
  behaviour, and never activates, edits, submits, or deletes
  beyond the named commit on the operator's behalf. A missing,
  hidden, moved, disabled, or re-rendered subject pauses or
  ends the sign-off in words with a named alternative or exit
  path, never silently substitutes an unrelated gate subject or
  claims the change was applied. Cancelling, expiring, or
  revoking restores the named prior value, focus, scroll, and
  selection, or states in words what could not be restored,
  and a conflict with a newer gate subject is named in words before
  either sign-off is presented as current.
- **Identity, staleness, and persistence are explicit.** Every
  sign-off names its subject identity, subject, submitter,
  signer, sign-off scope, conditions, and outcome in words,
  scope, origin, persistence scope, and version; staleness from
  a newer current state, a changed input, or an expired
  freshness window is named in words before the sign-off is
  presented as relied on, and the resolution — refresh, keep
  viewing read-only, or cancel — is the operator's named
  choice, never silent last-write-wins. Viewing, refreshing,
  cancelling, revoking, and committing each state what changes,
  what is removed, what remains reachable by the direct path,
  and how the prior state is restored, before commit; an
  sign-off that cannot persist where it claims to persist is
  named session-only in words, never presented as saved.
- **Sign-off, commit, and undo are explicit.** Sign-off names
  the subject, subject identity, sign-off scope, conditions,
  evidence, outcome, risks, scope, freshness, expiry,
  revocation/re-sign-off, and cancel path before commit, and states in
  words that signing off does not apply the change. Commit
  applies exactly the signed off subject identity inside the
  signed off scope and conditions, or names in words that it
  recomputed a different gate subject and signs off that difference
  first; commit is atomic for the named change: either the
  proposed state and its conflict resolution take effect
  together with proof, or the prior state remains exactly in
  force and the failure is named in words; a partial write is
  never presented as a sign-off. Undo restores the exact prior
  state, scope, focus, scroll, and selection, or states in
  words what could not be restored, and reset and import each
  name every value they remove or replace before commit.
- **Keyboard, touch, direction, and forced-colors.** Sign-off
  controls are reachable and operable by keyboard, are
  discoverable beside the subject they sign off, Escape behaviour
  is declared per variant and never silently commits, signs off,
  rejects, or signs off the subject, and touch targets keep the
  32px floor and 44px preferred size. Visual, DOM, tab, and
  assistive order agree in FA/RTL and EN/LTR, with sign-off scope
  before conditions before outcome in both directions and
  notation that does not reverse subject and signer silently.
  In forced-colors, signer, subject, and outcome identity and
  state survive in system colours and words; under
  reduced-motion, sign-off still happens without moving content
  or implying a sign-off that did not happen.

## 4. Proposal gate

Every sign-off change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why review,
preview, confirmation, validation, a test, a diff, a plan, a
state word, an error label, a recommendation, a default,
scheduling, or direct labelling cannot carry the meaning as
well; the declaring source or rule, submitter, signer,
subject, subject identity, sign-off scope, conditions, evidence,
outcome, basis and uncertainty, freshness and expiry,
revocation/re-sign-off, scope, limits, risks and warnings, commit path,
cancel path, proof of non-commit, owner, residual obligation,
exit, verification anchor, and consequence semantics as
published by Backend, including what happens on silence,
cancelling, failure, compromise, loss, expiry, revocation/re-sign-off,
replacement, partial or conditional sign-off, interrupted,
left, or opted-out sign-off, and escalation and when the
sign-off takes effect; the variant and its control pattern and
sign-off/partial-sign-off/not-a-sign-off standard; the
surfaces and sections affected; the declaring source or rule,
submitter, signer, subject, subject identity, sign-off scope,
point, scope, and call-site denominator counted on merged
`dev` before the change, script-injected markup included;
sign-off wording in FA and EN; truncation, wrap, and scroll
behaviour; direction behaviour in FA/RTL and EN/LTR; the
executing and signing owners; the single denominator that
will move; and the rollback, which is the exact merge commit
to revert. A record missing any field is returned, not
adopted. Repurposing sign-off to fake sign-off, hide a
still-open thing, widen the sign-off silently, exceed the scope
limit, preselect an option, shame or obstruct the direct path,
shrink the residual obligation silently, bypass a safety
check, or carry state is forbidden. No data, threshold, point,
or effect is invented here; a still-open claim stays unbuilt.
An assessment without a manager verdict changes nothing and
receives no credit; a pending pull request never moves a
tally.

## 5. Sign-off verification, every change

Sign-off is per subject and point, never per prompt in
isolation, in FA and EN, light and dark.
- Every sign-off answer actually takes effect with its
  declared variant and semantics: the declared declaring source
  or rule, submitter, signer, subject, subject identity,
  sign-off scope, conditions, evidence, outcome, basis and
  uncertainty, freshness and expiry, revocation/re-sign-off, scope, limits,
  risks and warnings, commit path, cancel path, proof of
  non-commit, owner, residual obligation, and verification are
  present at that call site, verified in the rendered layout,
  not assumed from the control name.
- The result is announced with its declaring source or rule,
  subject, signer, outcome, and point; sign-off, partial
  sign-off, and not a sign-off read in words, and empty,
  loading, and failed states are named, never an unpresented
  thing dressed as a sign-off or an expired toast dressed as
  a sign-off, a bare dash, a hidden hint, or a silently
  swallowed read.
- A destructive act from the sign-off is provably stated before
  commit with focus on Cancel, including the downstream
  residual obligation, and a still-open thing provably names
  its standing and point beside the control.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, sign-off
  order stays subject to signer to sign-off scope to conditions
  to outcome, and no sign-off/open, signer/subject,
  scope/outcome, or scope/elapsed pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no declaring source or
  rule, submitter, signer, subject, subject identity, sign-off
  scope, scope, point, evidence, consequence, or action is
  hidden, clipped, or pushed into page horizontal scroll, and
  actions keep the 32/44 floors.
- Signer, subject, and outcome read from words beside the
  sign-off; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; sign-off controls are
  reachable by keyboard with effect and point announced, Escape
  and close do not silently commit, approve, reject, opt out,
  or sign off the subject, a destructive edit confirms with focus
  on Cancel, and the sign-off change never strands focus or
  removes its value.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion, sign-off
  transitions still without moving content.
A surface that cannot be verified is recorded as unverified
with its owner and next step, never rounded up to a pass.
Green CI alone is never sign-off, and code reading
alone never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the denominator counted on merged `dev`, script literals and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the variant, control pattern, and state standard before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared sign-off treatment and the pilot surface in one pull request per subject branch, titled with name and role; Frontend #2 adopts in its own sections. Variant, semantics, effect, and parity change together, never the surface now and parity later.
4. **Verify** — QA re-checks every named surface by keyboard, in forced-colors, across collapse widths and both directions; the denominator never silently shrinks, and a removed dialect needs scripted proof of no consumption on the merged tree, including dynamically built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard result; the manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are re-measured on the same denominators; screenshots are re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 accepted `state.*` keys
  and exact FA/EN text of #77 are the single source for state
  text. No parallel system, synonymous key, or new hardcoded
  text may be created. Implementation wires the same 62 keys,
  adds `tuNoVitals` with the accepted #200 text, and removes
  the 29 dead keys only after proof of no consumption, with
  tests. Frontend #1 and Frontend #2 execute in their own
  sections; UI/UX owns text and acceptance; QA verifies. Zero
  of 62 keys are wired today. Sign-off state and empty text
  follow the same standard; no sign-off word is baked into
  markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and sign-off; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. The sign-off surface
  inside that drawer follows this process, and closing the
  drawer returns focus to the invoking action. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  sign-off in every section until closed with merged
  evidence. No sign-off change waives either gate; a
  destructive sign-off action still confirms with focus on
  Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold or point is invented;
  D3/D12/Q1 require Backend/QA evidence, so no sign-off surface
  labels a thing a sign-off, urgent, scarce, or socially
  proven from an invented presentation-point comparison, and no
  bulk-action sign-off pattern is introduced under D1.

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
one sign-off score. The sign-off change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
signer and subject identity in words, C4 declaring source
or rule, submitter, signer, subject, subject identity,
sign-off scope, conditions, evidence, outcome, basis and
uncertainty, freshness and expiry, revocation/re-sign-off, scope, limits,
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
the only pass; family and semantics, signer and subject
identity, declaring source or rule, subject identity, sign-off
scope, conditions, evidence, outcome, basis and uncertainty,
freshness and expiry, revocation/re-sign-off, scope, limits, risks, commit
and cancel paths, proof of non-commit, owner, residual
obligation and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because the
doctor badges, diagnosis cards, and gate labels read in
words while declaring source or rule, submitter, signer,
subject, subject identity, sign-off scope, conditions, evidence,
outcome, freshness, expiry, revocation/re-sign-off, scope, limits, risks,
commit path, cancel path, proof of non-commit, owner, and
residual obligation never appear together, with unknown,
loading, and failed collapsed into absences and no
forced-colors layer, while both P0 gates and screenshot
evidence fail in every section. Screenshots are **0/108**; no
section acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| SGN1 | Manager verdict adopting this sign-off process | Manager, UI/UX |
| SGN2 | One sign-off family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| SGN3 | Declaring source or rule, submitter, signer, subject, subject identity, sign-off scope, conditions, evidence, outcome, residual defects, basis and uncertainty, freshness and expiry, revocation/re-sign-off, scope, limits, risks and warnings, commit path, cancel path, proof of non-commit, owner, residual obligation, exit, verification, and consequence declared for every variant, FA and EN | Frontend #1, Backend |
| SGN4 | Signer, subject, and outcome in words beside the subject, never silent sign-off or a collapsed sign-off label | Frontend #1, QA |
| SGN5 | Unknown, loading, and failed sign-off states named, outcome recorded or not | Frontend #2, Backend |
| SGN6 | Direction parity visual/DOM/tab/assistive, subject-to-signer-to-sign-off-scope-to-conditions-to-outcome order both directions | Frontend #2, UI/UX |
| SGN7 | One control pattern per variant, consequence and exit before commit, focus survival | Frontend #1, QA |
| SGN8 | Sign-off state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| SGN9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| SGN10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be adopted before the next sign-off, review, preview,
confirmation, validation, test, simulation, dry-run, diff,
plan, apply, commit, save, undo, rollback, restore, backup,
update, credential, capture, remapping, keybinding, shortcut,
command palette, navigation, dialog, drawer, toast, banner, or
feedback change so variant, declaring source or rule,
submitter, signer, subject, subject identity, sign-off scope,
conditions, evidence, outcome, basis and uncertainty, freshness
and expiry, revocation/re-sign-off, scope, limits, risks and warnings,
commit path, cancel path, proof of non-commit, owner, and
residual obligation apply from the start. It takes its exact
place after a fresh manager verdict; the design-docs index
update remains last, after a recount.
