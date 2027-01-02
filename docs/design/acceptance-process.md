# Acceptance process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (acceptance presentation, naming,
acceptor and subject identity, criteria, delivered-result identity and
acceptance-scope presentation, outcome wording, keyboard and touch behaviour,
and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every acceptance relied on by an operator — the governed act by a named
acceptor accepting a named delivered result, change, or
section against named criteria and evidence, inside a named
scope and named conditions, with named residual defects and
residual obligation, recorded after delivery and before any
gate it may satisfy,
while committing nothing itself and leaving an equivalent
direct path available where one exists — and proof it was an
acceptance rather than a review, preview, confirmation,
validation, test, simulation, dry run, verdict, audit,
sign-off, consent, permission, apply, commit,
save, diff, plan, recommendation, default, pending state, or
silent steering: the declaring source or rule, deliverer,
acceptor, subject, delivered-result identity, acceptance scope,
conditions, evidence relied on, outcome, scope and limits,
freshness and expiry, revocation and re-acceptance path, risks and warnings,
commit and cancel paths, proof nothing was committed by
accepting, and partial, conditional, repeated, interrupted,
superseded, stale, revoked, or never-established state. It is
distinct from review, preview, confirmation, validation,
testing, simulation, dry run, diff, plan, approval, audit,
sign-off, consent, permission, apply, commit,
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
sign-off formally closes a gate, consent is the subject's own
agreement to be acted on, permission is a standing capability
held before any request, apply and commit change state, save
persists a value, undo reverses a commit, rollback returns to
a prior version, a screenshot records pixels, a
recommendation ranks an option, a default pre-selects it, a
reminder re-presents an obligation, scheduling creates
planned work, and expiry ends a surface by time, while an
acceptance only accepts the named delivered result inside
its named scope, without itself rendering it as live state,
judging beyond the named criteria, validating, testing,
applying, saving, merging, signing off, or discharging any
residual obligation it names,
changing the default, narrowing the alternatives, or raising
the price of the direct path — its exact declaring source or
rule, deliverer, acceptor, subject, delivered-result identity, acceptance
scope, conditions, evidence, outcome, basis and uncertainty,
freshness, scope, limits, expiry, revocation/re-acceptance, risks, commit
path, cancel path, quantifier (this one, each, both, all, or
none), proof nothing was committed, owner, residual
obligation, exit, and what it does not cover. A confirm
dialog, an unlock gesture, a consent note, a permission label,
or a queued state with no declaring source, acceptor, acceptance
scope, conditions, outcome, and freshness is never by itself
a governed acceptance; a confirmation dialog is the operator
authorising their own step rather than a second party
accepting a delivered result, a review outcome is findings rather
than acceptance, a verdict is the final judgement on a question, a validation message is a rule result, a
connection test is a test, a dry-run diff is a dry run, an
Apply or Confirm button is commit, a checksum or signature
check is verification of identity rather than permission, a
preselected option is a default, a ranked preferred option is
a recommendation, closing a dialog or pressing Cancel is
decline or dismissal, a toast timing out is expiry, a
scheduled restart or backup is scheduling, a Waiting or
queued label is pending, silence is never an acceptance, consent,
or refusal, and a disabled or absent control is never by
itself an acceptance or a rejection. Acceptance never commits
the change it accepts on, never re-shows a password, token,
recovery code, or other secret as part of the evidence, and
never lets a destructive, irreversible, credential, or
server-token change proceed from acceptance without the same
confirmation, focus on Cancel, and Backend safety check as
its direct path; an acceptance that would do so directly is not
an acceptance variant and is forbidden under this process. An
operator can hold an acceptance and leave every value unchanged,
cancel or let an acceptance expire or be revoked with the prior
state exactly in force, and commit from one surface without
downstream consumers changing; absence of an acceptance
statement is never proof that anything was requested,
accepted, not accepted, applied, scheduled, or still open unless
the source, subject, scope, point, and denominator are named.
Two acceptance claims derived from one render, save, or push
are never independent claims. A private key, token, recovery
code, or secret beside the acceptance result is never acceptance
text and is never re-shown. It changes no surface, implements
nothing, waives no gate, and claims no sign-off. Open pull
requests are pending and receive no credit; only merged `dev`
evidence counts.
Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md), [responsive
layout](responsive-layout-standard.md), [navigation shell](navigation-shell-standard.md), [keyboard and focus audit](keyboard-focus-audit.md),
[component inventory](component-inventory.md), [modal and dialog](modal-dialog-standard.md), [open design decisions](open-design-decisions.md),
and [state copy FA/EN](state-copy-fa-en.md).

Acceptance is distinct from capture, shortcut, keybinding,
remapping, reset, unbind, and import as well: capture records
a candidate input, a shortcut invokes a named action from a
named chord, a keybinding is the persistent declared mapping,
a remapping is the governed transition of that mapping, reset
restores a declared default set, unbind removes a mapping,
and import adopts a mapping from another profile, while an
acceptance is the bounded accepting act itself — declaring source or
rule, deliverer, acceptor, subject, delivered-result identity, acceptance
scope, conditions, evidence, outcome, freshness and expiry,
revocation/re-acceptance, risks and warnings, commit path, cancel path, and
proof of what was and was not committed — that ends in
exactly one of accepted, not accepted, cancelled, expired, revoked,
or superseded. A rendered summary proves at most what the
named source computed at the named point, never a committed
value, consent, acceptance, validation pass, test pass, or
conflict resolution; acceptance never executes the action it
accepts, never traps the operator without a named cancel that
works by keyboard, touch, and pointer, never hides a
condition outside its declared scope, and a cancelled,
expired, revoked, or superseded acceptance leaves the prior
state exactly in force and says so in words. An acceptance that
would render a secret, or commit a destructive, irreversible,
credential, or server-token change without the same
confirmation, focus on Cancel, and Backend safety check as
its direct path, is not an acceptance variant and is forbidden.
The acceptance state is announced in words and to assistive
technology when it opens, when its delivered result or conditions
change, and when it ends, never by colour, pulsing, or
position alone, and focus returns to the named invoking
control on every exit.

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Acceptance presentation, naming, visual acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared acceptance treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Declaring source or rule, deliverer, acceptor, subject, delivered-result identity, acceptance scope, conditions, evidence, outcome, basis and uncertainty, freshness and expiry, revocation/re-acceptance, scope, limits, risks and warnings, commit and cancel semantics, proof of non-commit, owner, residual obligation, exit, verification, and consequence semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner accepts its own exception, and no deliverer is the
sole acceptor of its own delivered result where a separate acceptor
is declared. QA only verifies and does not own a fix. UI/UX
does not implement panel code unless a manager task
explicitly expands scope. Backend publishes the declaring
source or rule, deliverer, acceptor, subject, delivered-result
identity, acceptance scope, conditions, evidence, outcome, basis
and uncertainty, freshness and expiry, revocation/re-acceptance, scope,
limits, risks and warnings, commit and cancel semantics,
proof of non-commit, owner, residual obligation, exit, and
verification; UI/UX states how that acceptance is presented,
named, and reached. Neither may invent the other's half: the
acceptance surface never states an acceptance, condition, outcome,
freshness, risk, or completion Backend did not publish, and
no acceptance is derived from a failed fetch, a timeout, a
disabled control, a raw error string, or a guess that silence
means acceptance, consent, refusal, or indifference. Credential
and server-token acceptance semantics stay with DevOps; Backend
publishes the operator-facing acceptance fact, and no acceptance
of a credential or server-token change without its full
direct-path confirmation is offered at all.

## 2. Acceptance on merged `dev` today

No governed operator acceptance family ships, and no surface
declares an accepting act with acceptor, delivered-result
identity, criteria, evidence, outcome, residual defects,
freshness, expiry, revocation and re-acceptance, and proof of
non-commit together; the word is rebuilt per surface under
competing meanings. In the twenty-one panel script, markup,
and style files on merged `dev`, the substring `accept`
appears 27 times, `acceptance` twice, `accepted` once,
`review` 154 times, `confirm` 164 times, `approve` once,
`approval` and `approver` zero, `reject` 38 times, `verdict`
24 times, `decline` and `assess` zero, `audit` 67 times,
`consent` six times, `permission` eight times, `pending` 68
times, and `sign-off`, `signoff`, `forced-colors`, and
`aria-keyshortcuts` zero. Whether a surface is acceptance,
applied state, healthy state, verification, or commit is
carried by handler choice and adjacency, and no surface names
the declaring source or rule, deliverer, acceptor, subject,
delivered-result identity, criteria, evidence, findings,
outcome, residual defects, basis and uncertainty, freshness,
expiry, revocation and re-acceptance, scope, limits, risks,
commit path, cancel path, proof of non-commit, owner,
residual obligation, and what the acceptance does not cover
beside the control.
Protocol and file acceptance form the first grammar, the word
accept with no acceptor. UDP acceptance is a checkbox value
carried into peer and setup payloads (`app.js:2521`,
`app.js:3960`, `index.html:2365`, `index.html:2512`), the
bundle restores it as `accept_udp` (`app.js:4299`), PROXY
Protocol asks the operator to turn on `acceptProxyProtocol`
in the Xray inbound first (`index.html:2444`,
`i18n-fa.js:2513`), and file inputs carry an HTML `accept`
attribute for `.tar.gz`, `.crt`, `.pem`, and `.key` uploads
(`app.js:13879`, `index.html:3424`). Yet none of these names
an acceptor accepting a delivered result against criteria,
so protocol intake, file filtering, and governed acceptance
share one word.
Applied and saved toasts form a second grammar, commit and
acceptance fused. Settings applied announces that the tunnel
restarted with the new settings (`app.js:6074`), optimizations
applied lists what ran (`app.js:8856-8858`), a tunnel update
announces settings updated and applied successfully
(`app.js:10941`), sync renders Applied or Not applied yet
(`app.js:5892`), and rules applied renders a timestamp or a
dash (`app.js:11820`). Yet no surface names who accepted the
delivered result, against which criteria and evidence, which
residual defects remain, or whether acceptance can be revoked,
so applied, saved, and accepted share one toast.
Working and healthy badges form a third grammar, state and
acceptance fused. A doctor verdict of PASS renders Working
(`app.js:8434-8435`, duplicated at `app.js:8527-8535`), a
diagnosis with no findings renders Everything checks out. The
tunnel is healthy. (`app.js:8293`), overall health renders
Unknown, Not monitored, Healthy, Critical, or Warning from
open-alert counts alone (`app.js:12379-12389`), and the Xray
step list includes Xray accepts the config beside ports,
service, and link steps (`app.js:6880`), rendered in Persian
as قبول کرد (`i18n-fa.js:2921`). Yet no surface names the
acceptor beside the badge, the criteria behind Working or
Healthy, the denominator accepted, or when acceptance goes
stale, so state, verdict, and acceptance share one badge.
Verified and queued states form a fourth grammar, evidence
and acceptance fused. Checksum manifest and signature are
verified before install and a failed check refuses the update
(`app.js:5297`), an unverified update target stays disabled
with its reason in words (`app.js:5186-5187`), cleanup is
confirmed by both endpoints or named unverified while waiting
(`app.js:10216`), and a queued configuration change is named
not applied yet in Persian (`i18n-fa.js:3496`), while the
only Persian پذیرش in the panel files is a navigation label
for design and acceptance (`i18n-fa.js:3525`) and the two
`acceptance` substrings are comments pointing at the merged
phase1-acceptance document (`enterprise.css:492`,
`tokens.css:124`). Yet no surface names which evidence the
acceptor relied on, which criteria it satisfied, which
residual defects were accepted with it, or how re-acceptance
is triggered, and Persian rendering has no governed FA/EN
vocabulary for acceptance outcomes — accepted, conditionally
accepted, not accepted, revoked, expired, superseded — so
verification, pending, and acceptance share one label.

## 3. The acceptance contract

- **Acceptance must earn its place.** The acceptance surface is
  presented only when it names a real, Backend-published
  declaring source or rule, deliverer, acceptor, subject,
  delivered-result identity, acceptance scope, conditions, evidence,
  outcome, basis and uncertainty, freshness and expiry,
  revocation/re-acceptance, scope, limits, risks and warnings, commit path,
  cancel path, proof of non-commit, owner, residual
  obligation, exit, verifier, verification, and consequence,
  and a manager verdict records why that variant, rather than
  review, preview, confirmation, validation, a test, a diff,
  a plan, a state word, an error label, a recommendation, a
  default, scheduling, or direct labelling, carries the
  meaning. Acceptance never creates urgency, scarcity, social
  proof, an acceptance, consent, or a completed change Backend did
  not publish, never moves the operator by itself, never
  changes a default or preselects an option, never substitutes
  for a heading, caption, or empty state, and operational
  status is never carried by acceptance alone. Inventing the
  acceptance dialect per section, and calling review, preview,
  confirmation, validation, testing, simulation, dry run,
  diff, plan, approval, audit, verdict, sign-off, consent,
  permission, apply, commit, save, undo, rollback, restore,
  screenshot, thumbnail, recommendation, suggestion, default,
  mandate, dismissal, scheduling, pending, expiry, and
  silence the same acceptance without declared semantics, are
  forbidden. Dark patterns are forbidden: confirm-shaming,
  false urgency or scarcity, invented social proof, hidden or
  unequal alternatives, preselection, obstruction, nagging
  past the scope limit, and making the direct path costlier
  than using the acceptance.
- **One family, named variants, declared semantics.** Acceptance
  is exactly one of: delivered-result acceptance accepting a named
  delivered result against named criteria inside a named scope;
  change acceptance accepting a named delivered difference;
  candidate acceptance accepting a named signed or versioned
  candidate; conditional acceptance accepting only while named
  conditions hold; partial acceptance accepting a named part and
  explicitly not the rest; repeated or renewed acceptance;
  no-acceptance (no acceptance may be recorded for this result, named
  in words rather than hiding the path); stale, expired, or
  revoked acceptance; not-accepted acceptance; disabled or
  opted-out acceptance; declared not acceptance — review, preview,
  confirmation, validation, test, simulation, dry run, diff,
  plan, approval, audit, sign-off, consent,
  permission, apply, commit, save, undo, rollback, restore,
  screenshot, thumbnail, recommendation, suggestion, default,
  mandate, reminder, notification, dismissal, deferral, or
  scheduling; or internal handling declared as not acceptance
  (pending, hold, timer expiry, queue eviction, re-render
  hiding, failure, timeout, or silence). An acceptance that
  would commit a destructive, irreversible, credential, or
  server-token change without the same confirmation and
  Backend safety check as its direct path, or render a secret,
  is not a variant and is forbidden. Each variant states its
  declaring source or rule, deliverer, acceptor, subject,
  delivered-result identity, acceptance scope, conditions, evidence,
  outcome, basis and uncertainty, freshness and expiry,
  revocation/re-acceptance, scope, limits, risks and warnings, commit path,
  cancel path, proof of non-commit, owner, residual
  obligation, exit, and verification in the same declaration,
  and is never a second badge, toast, or bare dash in acceptance
  clothing.
- **Acceptance never shrinks silently.** Acceptance for one
  subject never by itself discharges the wider question: every
  acceptance names which subject is accepted, which scope and
  conditions were accepted, which were not, which alternatives
  remain open now, what the direct path costs (nothing, unless
  Backend publishes otherwise), and who still owes any
  residual obligation; partial acceptance is named partial in
  words, and a downstream acknowledgement never discharges an
  upstream residual obligation early. Acceptance wider than the
  declared scope, presented past its expiry, or naming an
  outcome outside the published limit is exceeded or still
  open, named in words, and never silently clamped, extended,
  or repeated.
- **Acceptance, partial acceptance, and not an acceptance are three
  facts.** Acceptance names a named declaring source or rule
  transparently stating acceptance scope, conditions, evidence, and
  outcome for the named subject inside its scope, limits, and
  freshness window, with alternatives and the direct path
  still available; partial acceptance names the part accepted and
  the part explicitly not accepted, opaque, or still open; and
  not an acceptance names review, preview, confirmation,
  validation, a test, simulation, dry run, diff, plan, acceptance,
  audit, verdict, sign-off, consent, permission, apply,
  commit, save, undo, rollback, screenshot, thumbnail,
  recommendation, suggestion, default, mandate, reminder,
  notification, dismissal, expiry, scheduling, pending, or a
  thing never presented. Conditionally accepted, repeatedly
  presented, interrupted, resumed, left, opted out, revoked,
  superseded, undetermined, unreported, replaced, and not
  applicable are further distinct facts. Each is named in
  words and never collapsed into one badge, toast, dash,
  disabled control, or error signal. An acceptance is never
  merely hidden, preselected, required, resolved, or absent,
  acceptance, consent, or refusal is never inferred from
  silence, a timeout, or a vanished surface alone, and an
  operator inside an acceptance is never the acceptor or owner
  by adjacency.
- **Source and freshness are stated in words, never silent
  acceptance.** Every surface names its declaring source or
  rule, deliverer, acceptor, subject, delivered-result identity, acceptance
  scope, conditions, evidence, outcome, basis and uncertainty,
  scope and limits, the computed point, the freshness window
  and expiry, revocation/re-acceptance, risks and warnings, the commit path,
  the cancel path, proof of non-commit, the owner, the
  residual obligation, the verifier, the presentation time,
  and what the acceptance does not cover beside the control, in
  FA and EN. Latin technical values, times, and dates sit in
  `<bdi>`; counts, durations, and identifiers are never
  mirrored or reordered, and FA Jalali and EN Gregorian dates
  are never interchanged silently. Acceptance that cannot name
  its source or rule, acceptor, acceptance scope, conditions,
  evidence, and freshness is not presented as acceptance.
- **Acceptance scope, conditions, and exit are explicit.** Acceptance
  scope, conditions, evidence, outcome, and scope are different
  promises and are never interchanged: the surface states the
  subject, each condition accepted and why it matters, each
  condition not accepted, any basis offered and its uncertainty,
  which alternatives remain, what would withdraw, revoke, or
  supersede the acceptance, what viewing, cancelling, and the
  direct path each cost, how long it stays valid, what
  completes arrival, and how the operator leaves, defers, or
  opts out of the class. Using the direct path from acceptance
  is costless unless Backend publishes a real consequence in
  words; a stored flag never converts viewing into completion,
  acceptance, or consent; and acceptance is never presented as the
  commit itself unless a commit is declared.
- **Scheduling, pending, and expiry are not acceptance.** A
  scheduled restart or backup, a pending, Waiting, or queued
  label, a preselected default, timer expiry, queue eviction,
  re-render hiding, navigation away, and loss of focus happen
  without transparent acceptance and are named as such, never as
  an acceptance or acknowledged. An error or action prompt that
  must be seen follows the feedback standard and is not hidden
  into silence; where acceptance is allowed, every alternative
  remains reachable by a named path of equal dignity.
- **Cancelling and opting out survive the acceptance.** View,
  cancel, leave, defer, revocation, and opt-out paths are named
  before commit, remain reachable by keyboard, and carry equal
  dignity; none is hidden, shamed, or made costlier than using
  the acceptance. Focus after any choice lands on the subject or
  a named successor, never on the document body by accident,
  and the result, including any scope or opt-out state, is
  announced in words.
- **Delivered-result integrity and non-interference.** Every acceptance
  names its subject element or region in words, why it is
  shown, what the operator should notice, and what result is
  expected; deliverer, acceptor, subject, and delivered-result identity
  are stated in words, never by glyph, colour, position, icon,
  or separator alone, an acceptance never commits while the
  operator is merely viewing, scrolling, or copying unless that
  commit is the declared variant, never overrides a browser or
  operating-system chord silently, never traps focus, never
  blocks the underlying task beyond the declared modal
  behaviour, and never activates, edits, submits, or deletes
  beyond the named commit on the operator's behalf. A missing,
  hidden, moved, disabled, or re-rendered subject pauses or
  ends the acceptance in words with a named alternative or exit
  path, never silently substitutes an unrelated delivered result or
  claims the change was applied. Cancelling, expiring, or
  revoking restores the named prior value, focus, scroll, and
  selection, or states in words what could not be restored,
  and a conflict with a newer delivered result is named in words before
  either acceptance is presented as current.
- **Identity, staleness, and persistence are explicit.** Every
  acceptance names its delivered-result identity, subject, deliverer,
  acceptor, acceptance scope, conditions, and outcome in words,
  scope, origin, persistence scope, and version; staleness from
  a newer current state, a changed input, or an expired
  freshness window is named in words before the acceptance is
  presented as relied on, and the resolution — refresh, keep
  viewing read-only, or cancel — is the operator's named
  choice, never silent last-write-wins. Viewing, refreshing,
  cancelling, revoking, and committing each state what changes,
  what is removed, what remains reachable by the direct path,
  and how the prior state is restored, before commit; an
  acceptance that cannot persist where it claims to persist is
  named session-only in words, never presented as saved.
- **Acceptance, commit, and undo are explicit.** Acceptance names
  the subject, delivered-result identity, acceptance scope, conditions,
  evidence, outcome, risks, scope, freshness, expiry,
  revocation/re-acceptance, and cancel path before commit, and states in
  words that accepting does not apply the change. Commit
  applies exactly the accepted delivered-result identity inside the
  accepted scope and conditions, or names in words that it
  recomputed a different delivered result and accepts that difference first
  first; commit is atomic for the named change: either the
  proposed state and its conflict resolution take effect
  together with proof, or the prior state remains exactly in
  force and the failure is named in words; a partial write is
  never presented as an acceptance. Undo restores the exact prior
  state, scope, focus, scroll, and selection, or states in
  words what could not be restored, and reset and import each
  name every value they remove or replace before commit.
- **Keyboard, touch, direction, and forced-colors.** Acceptance
  controls are reachable and operable by keyboard, are
  discoverable beside the subject they accept, Escape behaviour
  is declared per variant and never silently commits, accepts,
  rejects, or accepts the subject, and touch targets keep the
  32px floor and 44px preferred size. Visual, DOM, tab, and
  assistive order agree in FA/RTL and EN/LTR, with acceptance scope
  before conditions before outcome in both directions and
  notation that does not reverse subject and acceptor silently.
  In forced-colors, acceptor, subject, and outcome identity and
  state survive in system colours and words; under
  reduced-motion, acceptance still happens without moving content
  or implying an acceptance that did not happen.

## 4. Proposal gate

Every acceptance change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why review,
preview, confirmation, validation, a test, a diff, a plan, a
state word, an error label, a recommendation, a default,
scheduling, or direct labelling cannot carry the meaning as
well; the declaring source or rule, deliverer, acceptor,
subject, delivered-result identity, acceptance scope, conditions, evidence,
outcome, basis and uncertainty, freshness and expiry,
revocation/re-acceptance, scope, limits, risks and warnings, commit path,
cancel path, proof of non-commit, owner, residual obligation,
exit, verification anchor, and consequence semantics as
published by Backend, including what happens on silence,
cancelling, failure, compromise, loss, expiry, revocation/re-acceptance,
replacement, partial or conditional acceptance, interrupted,
left, or opted-out acceptance, and escalation and when the
acceptance takes effect; the variant and its control pattern and
acceptance/partial-acceptance/not-an-acceptance standard; the
surfaces and sections affected; the declaring source or rule,
deliverer, acceptor, subject, delivered-result identity, acceptance scope,
point, scope, and call-site denominator counted on merged
`dev` before the change, script-injected markup included;
acceptance wording in FA and EN; truncation, wrap, and scroll
behaviour; direction behaviour in FA/RTL and EN/LTR; the
executing and accepting owners; the single denominator that
will move; and the rollback, which is the exact merge commit
to revert. A record missing any field is returned, not
accepted. Repurposing acceptance to fake acceptance, hide a
still-open thing, widen the acceptance silently, exceed the scope
limit, preselect an option, shame or obstruct the direct path,
shrink the residual obligation silently, bypass a safety
check, or carry state is forbidden. No data, threshold, point,
or effect is invented here; a still-open claim stays unbuilt.
An assessment without a manager verdict changes nothing and
receives no credit; a pending pull request never moves a
tally.

## 5. Acceptance verification, every change

Acceptance is per subject and point, never per prompt in
isolation, in FA and EN, light and dark.
- Every acceptance answer actually takes effect with its
  declared variant and semantics: the declared declaring source
  or rule, deliverer, acceptor, subject, delivered-result identity,
  acceptance scope, conditions, evidence, outcome, basis and
  uncertainty, freshness and expiry, revocation/re-acceptance, scope, limits,
  risks and warnings, commit path, cancel path, proof of
  non-commit, owner, residual obligation, and verification are
  present at that call site, verified in the rendered layout,
  not assumed from the control name.
- The result is announced with its declaring source or rule,
  subject, acceptor, outcome, and point; acceptance, partial
  acceptance, and not an acceptance read in words, and empty,
  loading, and failed states are named, never an unpresented
  thing dressed as an acceptance or an expired toast dressed as
  an acceptance, a bare dash, a hidden hint, or a silently
  swallowed read.
- A destructive act from the acceptance is provably stated before
  commit with focus on Cancel, including the downstream
  residual obligation, and a still-open thing provably names
  its standing and point beside the control.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, acceptance
  order stays subject to acceptor to acceptance scope to conditions
  to outcome, and no acceptance/open, acceptor/subject,
  scope/outcome, or scope/elapsed pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no declaring source or
  rule, deliverer, acceptor, subject, delivered-result identity, acceptance
  scope, scope, point, evidence, consequence, or action is
  hidden, clipped, or pushed into page horizontal scroll, and
  actions keep the 32/44 floors.
- Acceptor, subject, and outcome read from words beside the
  acceptance; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; acceptance controls are
  reachable by keyboard with effect and point announced, Escape
  and close do not silently commit, approve, reject, opt out,
  or accept the subject, a destructive edit confirms with focus
  on Cancel, and the acceptance change never strands focus or
  removes its value.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion, acceptance
  transitions still without moving content.
A surface that cannot be verified is recorded as unverified
with its owner and next step, never rounded up to a pass.
Green CI alone is never acceptance, and code reading
alone never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the denominator counted on merged `dev`, script literals and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the variant, control pattern, and state standard before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared acceptance treatment and the pilot surface in one pull request per subject branch, titled with name and role; Frontend #2 adopts in its own sections. Variant, semantics, effect, and parity change together, never the surface now and parity later.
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
  of 62 keys are wired today. Acceptance state and empty text
  follow the same standard; no acceptance word is baked into
  markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. The acceptance surface
  inside that drawer follows this process, and closing the
  drawer returns focus to the invoking action. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No acceptance change waives either gate; a
  destructive acceptance action still confirms with focus on
  Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold or point is invented;
  D3/D12/Q1 require Backend/QA evidence, so no acceptance surface
  labels a thing an acceptance, urgent, scarce, or socially
  proven from an invented presentation-point comparison, and no
  bulk-action acceptance pattern is introduced under D1.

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
one acceptance score. The acceptance change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
acceptor and subject identity in words, C4 declaring source
or rule, deliverer, acceptor, subject, delivered-result identity,
acceptance scope, conditions, evidence, outcome, basis and
uncertainty, freshness and expiry, revocation/re-acceptance, scope, limits,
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
the only pass; family and semantics, acceptor and subject
identity, declaring source or rule, delivered-result identity, acceptance
scope, conditions, evidence, outcome, basis and uncertainty,
freshness and expiry, revocation/re-acceptance, scope, limits, risks, commit
and cancel paths, proof of non-commit, owner, residual
obligation and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because the
doctor badges, diagnosis cards, and gate labels read in
words while declaring source or rule, deliverer, acceptor,
subject, delivered-result identity, acceptance scope, conditions, evidence,
outcome, freshness, expiry, revocation/re-acceptance, scope, limits, risks,
commit path, cancel path, proof of non-commit, owner, and
residual obligation never appear together, with unknown,
loading, and failed collapsed into absences and no
forced-colors layer, while both P0 gates and screenshot
evidence fail in every section. Screenshots are **0/108**; no
section acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| ACPT1 | Manager verdict adopting this acceptance process | Manager, UI/UX |
| ACPT2 | One acceptance family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| ACPT3 | Declaring source or rule, deliverer, acceptor, subject, delivered-result identity, acceptance scope, conditions, evidence, outcome, residual defects, basis and uncertainty, freshness and expiry, revocation/re-acceptance, scope, limits, risks and warnings, commit path, cancel path, proof of non-commit, owner, residual obligation, exit, verification, and consequence declared for every variant, FA and EN | Frontend #1, Backend |
| ACPT4 | Acceptor, subject, and outcome in words beside the subject, never silent acceptance or a collapsed acceptance label | Frontend #1, QA |
| ACPT5 | Unknown, loading, and failed acceptance states named, outcome recorded or not | Frontend #2, Backend |
| ACPT6 | Direction parity visual/DOM/tab/assistive, subject-to-acceptor-to-acceptance-scope-to-conditions-to-outcome order both directions | Frontend #2, UI/UX |
| ACPT7 | One control pattern per variant, consequence and exit before commit, focus survival | Frontend #1, QA |
| ACPT8 | Acceptance state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| ACPT9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| ACPT10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be accepted before the next acceptance, review, preview,
confirmation, validation, test, simulation, dry-run, diff,
plan, apply, commit, save, undo, rollback, restore, backup,
update, credential, capture, remapping, keybinding, shortcut,
command palette, navigation, dialog, drawer, toast, banner, or
feedback change so variant, declaring source or rule,
deliverer, acceptor, subject, delivered-result identity, acceptance scope,
conditions, evidence, outcome, basis and uncertainty, freshness
and expiry, revocation/re-acceptance, scope, limits, risks and warnings,
commit path, cancel path, proof of non-commit, owner, and
residual obligation apply from the start. It takes its exact
place after a fresh manager verdict; the design-docs index
update remains last, after a recount.
