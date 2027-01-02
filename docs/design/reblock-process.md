# Reblock process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (reblock presentation, naming, requester,
original blocker, reblock authority, block and blocked-action identity,
criteria, reblock-scope presentation, outcome wording, keyboard and
touch behaviour, and visual acceptance). Scope: the six sections
`dashboard`, `agents`, `topologies`, `tunnels`, `cores`, and
`benchmark`. This document governs every reblock relied on by an
operator — the governed act by a named reblock authority that re-imposes a
named block on a named subject for a named action, in whole or in a
named part, after a named prior reblock, lift, expiry, or never-blocked
state, requested by a named reblock requester or fired by a named
trigger, on named grounds and evidence, inside a named reblock scope
and conditions, from a named effective time, with exactly which
actions are blocked again and which remain available stated in words,
recorded against the prior state it reverses, while committing nothing
beyond that re-imposition itself and leaving an equivalent direct path available where one
exists — and proof it was a reblock rather than a reblock, lift, stay, appeal,
review, preview, confirmation, validation, test, simulation, dry run,
verdict, audit, acceptance, approval, sign-off, consent, permission,
unlock, enable, expiry, resume, failback, revocation, retry, override,
exception, waiver, escalation, complaint, feedback, apply, commit, save,
undo, rollback, restore, reset, clear, remove, dismiss, acknowledgement,
diff, plan, recommendation, default, pending state, or silent steering:
the declaring source or rule, reblock requester or trigger, prior unblock, lift, expiry, or never-blocked state, original
blocker, reblock authority, subject, block identity, blocked action,
grounds, evidence, reblock scope, conditions, effective time, newly blocked
and still-available actions, outcome, basis and uncertainty, freshness and
expiry, unblock and appeal path, scope, limits, risks and warnings,
commit path, cancel path, proof of non-commit beyond re-imposing the named
block, owner, residual obligation, exit, verification, and consequence,
and partial, conditional, repeated, interrupted, superseded, stale,
refused, or never-established state. It is distinct from its neighbours:
a lift terminates a governed stay and restores a suspended decision's
effects, a stay suspends those effects, an appeal asks a named reviewer
to reconsider a decision, a review judges a proposal against criteria, a
preview renders it read-only, confirmation authorises the operator's own
next step, validation checks rules, a test exercises a real path, a
simulation models behaviour, a dry run executes the planning path
without applying, a diff lists differences, a plan orders intended
actions, an approval grants permission to proceed, an audit examines
records after the fact, a verdict finally judges a named question,
acceptance accepts a named delivered result, sign-off formally closes a
named gate, consent is the subject's own agreement to be acted on,
permission is a standing capability held before any request, unlock
opens a form or credential gate for editing, enable turns a feature or
member on, expiry ends a block by time alone, resume restarts paused
work, failback returns routing to a primary, revocation withdraws a
credential or grant, apply and commit change state, save persists a
value, undo reverses a commit, rollback returns to a prior version,
reset returns a counter or value to a starting point, clear and remove
delete a value or record, dismissal puts a surface away, acknowledgement
records receipt, a screenshot records pixels, a recommendation ranks an
option, a default pre-selects it, a reminder re-presents an obligation,
scheduling creates planned work, retry re-runs the same operation, an
override substitutes an operator value, an exception exempts a case from
a rule, a waiver relinquishes a requirement, escalation raises urgency
or ownership, a complaint records dissatisfaction, and feedback supplies
an opinion, while a reblock only re-imposes the named block inside its
named scope and blocks exactly the named actions from the named
effective time, without itself reconsidering, overturning, validating,
testing, applying, saving, disabling, locking, or merging anything, or
discharging any residual obligation it names, changing the default,
narrowing the alternatives, or raising the price of the direct path. A
Block lifted badge, an Unlock to Replace button, an enabled toggle, a
disabled checkbox with a `block_reason` title, a Reset usage button, a
confirm dialog, a consent note, a permission label, a Retry button, a
manual override, a clear or remove action, a dismissal, or a queued
state with no declaring source or rule, reblock requester or trigger,
original blocker, reblock authority, subject, block identity, blocked
action, grounds, evidence, reblock scope, conditions, effective time,
newly blocked and still-available actions, outcome, basis and uncertainty,
freshness and expiry, unblock and appeal path, scope, limits, risks and
warnings, commit path, cancel path, proof of non-commit beyond re-imposing
the named block, owner, residual obligation, exit, verification, and
consequence is never by itself a governed reblock; an observed external
route recovery is not an authority removing a governed block, a gate
verdict saying `can_enable` is false states that a block exists rather
than removing it, unlocking a form grants edit access rather than
reblocking the underlying subject, enabling turns something on whether
or not a block existed, reset restores a counter without naming the
block it supposedly re-imposed, Retry re-runs an operation without removing
its impediment, an override replaces a value without re-imposing the block
that produced it, a checksum or signature check is verification of
identity rather than permission, a preselected option is a default, a
ranked preferred option is a recommendation, closing a dialog or
pressing Cancel is decline or dismissal, a toast timing out is expiry, a
scheduled restart or backup is scheduling, a Waiting or queued label is
pending, silence is never a reblock, consent, or refusal, and a
disabled or absent control is never by itself a reblock, a refused
reblock, or a block still in force. Reblock never commits any action
beyond removing the named availability, never re-shows
a password, token, recovery code, or other secret as part of the
evidence, and never lets a destructive, irreversible, credential, or
server-token change proceed without the same confirmation, with focus on
Cancel, and Backend safety check as its direct path. Partial reblock
names the part blocked again and the part still available in words; a refused,
withdrawn, expired, or superseded reblock leaves the prior unblocked
state exactly in force unless a named expiry or supersession says
otherwise in words.

Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md), [responsive
layout](responsive-layout-standard.md), [navigation shell](navigation-shell-standard.md), [keyboard and focus audit](keyboard-focus-audit.md),
[component inventory](component-inventory.md), [modal and dialog](modal-dialog-standard.md), [open design decisions](open-design-decisions.md),
and [state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Reblock presentation, naming, visual acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared reblock treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Declaring source or rule, reblock requester or trigger, prior unblock, lift, expiry, or never-blocked state, original blocker, reblock authority, subject, block identity, blocked action, grounds, evidence, reblock scope, conditions, effective time, newly blocked and still-available actions, outcome, basis and uncertainty, freshness and expiry, unblock and appeal path, scope, limits, risks and warnings, commit path, cancel path, proof of non-commit beyond re-imposing the named block, owner, residual obligation, exit, verification, and consequence semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner reblocks on its own unblock where a separate reblock
authority is declared, and no reblock requester is the sole reblock
authority for a block it asked to re-impose. QA only verifies and does not
own a fix. UI/UX does not implement panel code unless a manager task
explicitly expands scope. Backend publishes the declaring source or
rule, reblock requester or trigger, prior unblock, lift, expiry, or never-blocked state, original blocker, reblock authority,
subject, block identity, blocked action, grounds, evidence, reblock
scope, conditions, effective time, newly blocked and still-available actions,
outcome, basis and uncertainty, freshness and expiry, re-block and
appeal path, scope, limits, risks and warnings, commit path, cancel
path, proof of non-commit beyond re-imposing the named block, owner,
residual obligation, exit, verification, and consequence; UI/UX states
how that reblock is presented, named, and reached. Neither may invent
the other's half: the reblock surface never states a reblock,
condition, outcome, freshness, risk, or completion Backend did not
publish, and no reblock is derived from a failed fetch, a timeout, a
disabled control, a raw error string, a `block_reason` title, or a guess
that silence means reblock, consent, refusal, or indifference.
Credential and server-token reblock semantics stay with DevOps; Backend
publishes the operator-facing reblock fact, and no reblock of a
credential or server-token subject without its full direct-path
confirmation is offered at all.

## 2. Reblock on merged `dev` today

No governed operator reblock family ships, and no surface declares the
re-imposition of a block with the declaring source or rule, reblock requester
or trigger, original blocker, reblock authority, subject, block
identity, blocked action, grounds, evidence, reblock scope, conditions,
effective time, newly blocked and still-available actions, outcome, basis and
uncertainty, freshness and expiry, unblock and appeal path, scope,
limits, risks and warnings, commit path, cancel path, proof of non-
commit beyond re-imposing the named block, owner, residual obligation,
exit, verification, and consequence together; the word itself is absent
and its neighbours are rebuilt per surface under competing meanings. In
seventeen panel script, markup, and style files on merged `dev`
(`app.js`, `index.html`, `i18n-fa.js`, `mesh.js`, `meshtabs.js`,
`topology.js`, `wizard.js`, `matrix_edit.js`, `tunnel_overview.js`,
`base.css`, `enterprise.css`, `tokens.css`, `quantum-mesh.css`,
`fonts.css`, `mesh.html`, `wizard.html`, and `design-system.html`),
`reblock`, `re-block`, `appeal`, `forced-colors` and `aria-keyshortcuts`
appear zero times, while `block` appears 282 times, `blocked` 53 times,
`blocking` three times, `block_reason` six times, `can_enable` 10 times,
`unlock` 28 times, `locked` 77 times, `enable` 341 times, `disable` 504
times, `disabled` 448 times, `lift` 69 times, `lifted` five times,
`stay` 108 times, `override` 19 times, `exception` once, `retry` 112
times, `clear` 107 times, `remove` 397 times, `dismiss` 12 times,
`acknowledg` three times, and `healthy` 102 times. Whether a surface is
a reblock, an observed block ending, a gate verdict, an unlock, an
enable, a reset, a clear, a remove, a dismissal, or an override is
carried by handler choice and adjacency, and no surface names the
declaring source or rule, reblock requester or trigger, prior unblock, lift, expiry, or never-blocked state, original
blocker, reblock authority, subject, block identity, blocked action,
grounds, evidence, reblock scope, conditions, effective time, newly blocked
and still-available actions, outcome, basis and uncertainty, freshness and
expiry, unblock and appeal path, scope, limits, risks and warnings,
commit path, cancel path, proof of non-commit beyond re-imposing the named
block, owner, residual obligation, exit, verification, and consequence
beside the control.

Gate verdicts form the first grammar, a statement that a block exists
mistaken for a governed act re-imposing it after a prior unblock. The server `can_enable`/`block_reason`
verdict is carried through for the Cores grid (`app.js:12808-12811`), a
core that is not installed and cannot be enabled gets a disabled
checkbox (`app.js:13057-13060`), the mesh dialect disables with
`block_reason` only in a title (`mesh.js:908`), the agent dialect
renders a disabled install button with `block_reason` only in a title
(`meshtabs.js:3179`, `meshtabs.js:3190-3191`), and the wizard branches
on `can_enable` (`wizard.js:342`, `wizard.js:372`). Yet no surface names
who may reblock, on what grounds, with what evidence, from what
effective time, or which actions are blocked again, so a disabled control, a hover-
only reason, and a governed reblock share one checkbox.

External network block and Block lifted form the second grammar, an
observed route recovery and its ending mistaken for a governed
reblock. Rescue renders the blocked side and Block lifted
(`app.js:1062-1071`, `app.js:1066`) driven by `block_lifted` beside
suspected and active state (`app.js:9238`, `app.js:9250`), GRE is
described as blocked with a public-IP fallback (`app.js:874`,
`app.js:4056-4057`), and the Rescue surface is a workaround for one-way
blocked paths (`index.html:1943`). Yet no surface names which governed
block is re-imposed, who re-imposed it, or which actions remain
available, so an external censor's path recovering or blocking again, a
workaround staying active, and a reblock share one badge.

Unlock and enable form the third grammar, edit access and switching on
mistaken for re-imposing an impediment. Unlock to Replace opens the setup
form, with unlocking named as the explicit replace consent
(`app.js:3821-3854`, `app.js:3934`, `app.js:3938`; `index.html:2408`;
Persian باز کردن قفل برای جایگزینی at `i18n-fa.js:421`), while enable
and disable toggles appear throughout the seventeen files. Yet no
surface names the block identity, the reblock authority distinct from
the operator pressing the button, the newly blocked actions, or the part
still available, so opening a form, turning a member on, and reblocking
share one button.

Reset, storage and clipboard blockage, and healthy badges form the
fourth grammar, counter restoration and absence mistaken for re-imposition. A
usage-blocked row renders Cut and offers Reset usage
(`app.js:8693-8710`), storage-blocked and clipboard-blocked fallbacks
silently keep defaults or ask for Ctrl+V (`app.js:566`,
`meshtabs.js:74`), a manual public-IP override is labelled Operator
override (unverified) (`meshtabs.js:67`, `meshtabs.js:3056`), a
diagnosis with no findings renders Everything checks out. The tunnel is
healthy. (`app.js:8293`), and overall health renders Unknown, Not
monitored, Healthy, Critical, or Warning from open-alert counts alone
(`app.js:12379-12389`). Persian rendering has مسدود for Blocked
(`i18n-fa.js:1627`), انسداد برطرف شد for Block lifted
(`i18n-fa.js:1039`), and سرور مسدودشده for the blocked server
(`i18n-fa.js:262`) but no governed FA/EN vocabulary for reblock outcomes
— requested, granted, refused, partial, superseded, withdrawn — so gate
verdict, route recovery, unlock, enable, reset, override, state, and
reblock share one badge and one field.

## 3. The reblock contract

- **Reblock must earn its place.** The reblock surface is presented only
  when it names a real, Backend-published declaring source or rule,
  reblock requester or trigger, prior unblock, lift, expiry, or never-blocked state, original blocker, reblock authority,
  subject, block identity, blocked action, grounds, evidence, reblock
  scope, conditions, effective time, newly blocked and still-available actions,
  outcome, basis and uncertainty, freshness and expiry, re-block and
  appeal path, scope, limits, risks and warnings, commit path, cancel
  path, proof of non-commit beyond re-imposing the named block, owner,
  residual obligation, exit, verification, and consequence, and a
  manager verdict records why that variant, rather than lift, unlock,
  enable, expiry, resume, failback, review, preview, confirmation,
  validation, a test, a diff, a plan, a state word, an error label, a
  recommendation, a default, scheduling, or direct labelling, carries
  the meaning. Reblock never creates urgency, scarcity, social proof, an
  reblock, consent, or a completed change Backend did not publish, never
  moves the operator by itself, never changes a default or preselects an
  option, never substitutes for a heading, caption, or empty state, and
  operational status is never carried by reblock alone. Inventing the
  reblock dialect per section, and calling lift, stay, appeal, review,
  preview, confirmation, validation, testing, simulation, dry run, diff,
  plan, approval, audit, verdict, acceptance, consent, permission,
  unlock, enable, apply, commit, save, undo, rollback, restore, reset,
  screenshot, thumbnail, recommendation, suggestion, default, mandate,
  dismissal, scheduling, pending, expiry, resume, failback, and silence
  the same reblock without declared semantics, are forbidden. Dark
  patterns are forbidden: confirm-shaming, false urgency or scarcity,
  invented social proof, hidden or unequal alternatives, preselection,
  obstruction, nagging past the scope limit, and making the direct path
  costlier than using the reblock.

- **One family, named variants, declared semantics.** Reblock is exactly
  one of: full reblock re-imposing the whole named block and blocking
  every named action again; partial reblock re-imposing a named part and
  explicitly not the rest; conditional reblock taking effect only while
  named conditions hold; triggered reblock fired by a named Backend
  trigger rather than a requester; time-boxed reblock blocking actions
  again for a named window before the block expires or is re-decided; refused
  reblock with named grounds and unblock/appeal path; withdrawn reblock
  request; no-reblock (no reblock may be recorded for this subject, named
  in words rather than hiding the path); stale, superseded, or
  inadmissible reblock; granted, refused, partial, or withdrawn reblock
  outcome; declared not reblock — unblock, lift, stay, appeal, review, preview,
  confirmation, validation, test, simulation, dry run, diff, plan,
  approval, audit, verdict, acceptance, sign-off, consent, permission,
  unlock, enable, expiry, resume, failback, revocation, retry, override,
  exception, waiver, escalation, complaint, feedback, apply, commit,
  save, undo, rollback, restore, reset, clear, remove, dismiss,
  acknowledgement, screenshot, thumbnail, recommendation, suggestion,
  default, mandate, reminder, notification, dismissal, deferral, or
  scheduling; or internal handling declared as not reblock (pending,
  hold, timer expiry, queue eviction, re-render hiding, failure,
  timeout, or silence). A reblock that would commit a destructive,
  irreversible, credential, or server-token change without the same
  confirmation and Backend safety check as its direct path, or render a
  secret, is not a variant and is forbidden. Each variant states its
  declaring source or rule, reblock requester or trigger, original
  blocker, reblock authority, subject, block identity, blocked action,
  grounds, evidence, reblock scope, conditions, effective time, restored
  and still-available actions, outcome, basis and uncertainty, freshness
  and expiry, unblock and appeal path, scope, limits, risks and
  warnings, commit path, cancel path, proof of non-commit beyond
  re-imposing the named block, owner, residual obligation, exit,
  verification, and consequence in the same declaration, and is never a
  second badge, toast, Unlock button, enable toggle, override field,
  disabled checkbox, or bare dash in reblock clothing.

- **Reblock never shrinks silently.** Reblock for one subject never by
  itself discharges the wider question: every reblock names which block
  is re-imposed, which scope and actions are blocked again, which remain
  available, which alternatives remain open now, what the direct path
  costs (nothing, unless Backend publishes otherwise), and who still
  owes any residual obligation; partial reblock is named partial in
  words, and a downstream acknowledgement never discharges an upstream
  residual obligation early. Reblock wider than the declared scope,
  presented past its expiry, or naming an outcome outside the published
  limit is exceeded or still open, named in words, and never silently
  clamped, extended, or repeated.

- **Reblock, partial reblock, and not a reblock are three facts.**
  Reblock names a named declaring source or rule transparently stating
  reblock scope, conditions, evidence, effective time, and outcome for
  the named subject inside its scope, limits, and freshness window, with
  alternatives and the direct path still available; partial reblock
  names the part blocked again and the part explicitly still available, opaque,
  or still open; and not a reblock names lift, stay, appeal, review,
  preview, confirmation, validation, a test, simulation, dry run, diff,
  plan, sign-off, unlock, enable, expiry, resume, failback, retry,
  override, audit, verdict, acceptance, consent, permission, apply,
  commit, save, undo, rollback, reset, clear, remove, dismiss,
  screenshot, thumbnail, recommendation, suggestion, default, mandate,
  reminder, notification, dismissal, scheduling, pending, or a thing
  never presented. Conditionally granted, repeatedly presented,
  interrupted, resumed, left, opted out, refused, superseded,
  undetermined, unreported, replaced, and not applicable are further
  distinct facts. Each is named in words and never collapsed into one
  badge, toast, dash, disabled control, title attribute, or error
  signal. A reblock is never merely hidden, preselected, required,
  resolved, or absent, reblock, consent, or refusal is never inferred
  from silence, a timeout, or a vanished surface alone, and an operator
  inside a reblock is never the reblock authority or owner by
  adjacency.

- **Source and freshness are stated in words, never silent reblock.**
  Every surface names its declaring source or rule, reblock requester or
  trigger, original blocker, reblock authority, subject, block identity,
  blocked action, grounds, evidence, reblock scope, conditions,
  effective time, newly blocked and still-available actions, outcome, basis and
  uncertainty, freshness and expiry, unblock and appeal path, scope,
  limits, risks and warnings, commit path, cancel path, proof of
  non-commit beyond re-imposing the named block, owner, residual
  obligation, exit, verification, and consequence, the computed point,
  the presentation time, and what the reblock does not cover beside the
  control, in FA and EN. Latin technical values, times, and dates sit in
  `<bdi>`; counts, durations, and identifiers are never mirrored or
  reordered, and FA Jalali and EN Gregorian dates are never interchanged
  silently. A reblock that cannot name its source or rule, reblock
  authority, block identity, reblock scope, conditions, evidence,
  effective time, and freshness is not presented as a reblock.

- **Reblock scope, conditions, and exit are explicit.** Reblock scope,
  conditions, evidence, effective time, outcome, and scope are different
  promises and are never interchanged: the surface states the subject,
  each action blocked again and why it matters, each action still available,
  any basis offered and its uncertainty, which alternatives remain, what
  would refuse, withdraw, or supersede the reblock, what viewing,
  cancelling, and the direct path each cost, how long it stays valid,
  what completes arrival, and how the operator leaves, defers, or opts
  out of the class. Using the direct path from reblock is costless
  unless Backend publishes a real consequence in words; a stored flag
  never converts viewing into completion, reblock, or consent; and
  reblock is never presented as the commit itself unless a commit is
  declared.

- **Scheduling, pending, and expiry are not reblock.** A scheduled
  restart or backup, a pending, Waiting, or queued label, a preselected
  default, timer expiry, queue eviction, re-render hiding, navigation
  away, and loss of focus happen without transparent reblock and are
  named as such, never as a reblock or acknowledged. An error or action
  prompt that must be seen follows the feedback standard and is not
  hidden into silence; where reblock is allowed, every alternative
  remains reachable by a named path of equal dignity.

- **Cancelling and opting out survive the reblock.** View, cancel,
  leave, defer, withdraw, and opt-out paths are named before commit,
  remain reachable by keyboard, and carry equal dignity; none is hidden,
  shamed, or made costlier than using the reblock. Focus after any
  choice lands on the subject or a named successor, never on the
  document body by accident, and the result, including any scope or
  opt-out state, is announced in words.

- **Block integrity and non-interference.** Every reblock names its
  subject element or region in words, why it is shown, what the operator
  should notice, and what result is expected; reblock requester or
  trigger, original blocker, reblock authority, subject, block identity,
  and blocked action are stated in words, never by glyph, colour,
  position, icon, title attribute, or separator alone, a reblock never
  commits while the operator is merely viewing, scrolling, or copying
  unless that commit is the declared variant, never overrides a browser
  or operating-system chord silently, never traps focus, never blocks
  the underlying task beyond the declared modal behaviour, and never
  activates, edits, submits, or deletes beyond re-imposing the named block
  on the operator's behalf. A missing, hidden, moved, disabled, or
  re-rendered subject pauses or ends the reblock in words with a named
  alternative or exit path, never silently substitutes an unrelated
  subject or claims the change was applied. Cancelling,
  refusing, or withdrawing restores the named prior value, focus,
  scroll, and selection, or states in words what could not be restored,
  and a conflict with a newer block subject is named in words before
  either reblock is presented as current.

- **Identity, staleness, and persistence are explicit.** Every reblock
  names its block identity, blocked action, subject, reblock requester
  or trigger, original blocker, reblock authority, reblock scope,
  conditions, effective time, and outcome in words, scope, origin,
  persistence scope, and version; staleness from a newer current state,
  a changed input, or an expired freshness window is named in words
  before the reblock is presented as relied on, and the resolution —
  refresh, keep viewing read-only, or cancel — is the operator's named
  choice, never silent last-write-wins. Viewing, refreshing, cancelling,
  withdrawing, and committing each state what changes, what is removed,
  what remains reachable by the direct path, and how the prior state is
  restored, before commit; a reblock that cannot persist where it
  claims to persist is named session-only in words, never presented as
  saved.

- **Reblock, commit, and undo are explicit.** Reblock names the subject,
  block identity, blocked action, grounds, reblock scope, conditions,
  evidence, effective time, outcome, risks, scope, freshness, expiry,
  unblock/appeal, and cancel path before commit, and states in words
  that re-imposing the block does not decide the underlying question or
  apply any change beyond blocking the named actions again. Commit removes
  exactly the named block inside the reblock scope and conditions from
  the effective time, or names in words that it recomputed a different
  blocked subject and reblocks that difference first; commit is atomic
  for the named re-imposition: either the reblocked state and its conflict
  resolution take effect together with proof, or the prior state remains
  exactly in force and the failure is named in words; a partial write is
  never presented as a reblock. Undo restores the exact prior state,
  scope, focus, scroll, and selection, or states in words what could not
  be restored, and reset and import each name every value they remove or
  replace before commit.

- **Keyboard, touch, direction, and forced-colors.** Reblock controls
  are reachable and operable by keyboard, are discoverable beside the
  block they remove, Escape behaviour is declared per variant and never
  silently commits, files, reblocks, or decides the reblock, and touch
  targets keep the 32px floor and 44px preferred size. Visual, DOM, tab,
  and assistive order agree in FA/RTL and EN/LTR, with reblock scope
  before conditions before outcome in both directions and notation that
  does not reverse subject and reblock authority silently. In
  forced-colors, reblock authority, subject, and outcome identity and
  state survive in system colours and words; under reduced-motion,
  reblock still happens without moving content or implying a reblock
  that did not happen. No `aria-keyshortcuts` chord is invented for
  reblock; any future chord follows the keybinding process and is
  announced in words.

## 4. Proposal gate

Every reblock change is one record naming: the change class (add, re-
variant, re-word, restyle, remove); why unblock, lift, unlock, enable, expiry,
resume, failback, review, preview, confirmation, validation, a test, a
diff, a plan, a state word, an error label, a recommendation, a default,
scheduling, or direct labelling cannot carry the meaning as well; the
declaring source or rule, reblock requester or trigger, prior unblock, lift, expiry, or never-blocked state, original
blocker, reblock authority, subject, block identity, blocked action,
grounds, evidence, reblock scope, conditions, effective time, newly blocked
and still-available actions, outcome, basis and uncertainty, freshness and
expiry, unblock and appeal path, scope, limits, risks and warnings,
commit path, cancel path, proof of non-commit beyond re-imposing the named
block, owner, residual obligation, exit, verification, and consequence
as published by Backend, including what happens on silence, cancelling,
failure, compromise, loss, expiry, unblock/appeal, replacement, partial
or conditional reblock, interrupted, left, or opted-out reblock, and
escalation and when the reblock takes effect; the variant and its
control pattern and reblock/partial-reblock/not-an-reblock standard; the
surfaces and sections affected; the declaring source or rule, reblock
requester or trigger, original blocker, reblock authority, subject,
block identity, blocked action, reblock scope, point, scope, and call-
site denominator counted on merged `dev` before the change, script-
injected markup included; reblock wording in FA and EN; truncation,
wrap, and scroll behaviour; direction behaviour in FA/RTL and EN/LTR;
the executing and signing owners; the single denominator that will move;
and the rollback, which is the exact merge commit to revert. A record
missing any field is returned, not adopted. Repurposing reblock to fake
reblock, hide a newly blocked thing, widen the reblock silently, exceed
the scope limit, preselect an option, shame or obstruct the direct path,
shrink the residual obligation silently, bypass a safety check, or carry
state is forbidden. No data, threshold, point, or effect is invented
here; a newly blocked claim stays unbuilt. An assessment without a
manager verdict changes nothing and receives no credit; a pending pull
request never moves a tally.

## 5. Reblock verification, every change

Reblock is per subject and point, never per prompt in isolation, in FA
and EN, light and dark. - Every reblock answer actually takes effect
with its declared variant and semantics: the declared declaring source
or rule, reblock requester or trigger, original blocker, reblock
authority, subject, block identity, blocked action, grounds, evidence,
reblock scope, conditions, effective time, newly blocked and still-available
actions, outcome, basis and uncertainty, freshness and expiry, re-block
and appeal path, scope, limits, risks and warnings, commit path, cancel
path, proof of non-commit beyond re-imposing the named block, owner,
residual obligation, exit, verification, and consequence are present at
that call site, verified in the rendered layout, not assumed from the
control name. - The result is announced with its declaring source or
rule, subject, reblock authority, outcome, and point; reblock, partial
reblock, and not a reblock read in words, and empty, loading, and
failed states are named, never an unpresented thing dressed as an
reblock or an expired toast dressed as a reblock, a bare dash, a hidden
hint, a title-only reason, or a silently swallowed read. - A destructive
act from the reblock is provably stated before commit with focus on
Cancel, including the downstream residual obligation, and a still-
blocked thing provably names its standing and point beside the control.
- Visual, DOM, tab, and assistive order agree in both directions; the
value and its words stay together, reblock order stays subject to
reblock authority to reblock scope to conditions to outcome, and no
reblock/blocked, reblock authority/subject, scope/outcome, or
scope/elapsed pair is silently reversed. - At 1440/1024/768/375 and 200%
zoom, no declaring source or rule, reblock requester or trigger,
original blocker, reblock authority, subject, block identity, blocked
action, reblock scope, scope, point, evidence, consequence, or action is
hidden, clipped, or pushed into page horizontal scroll, and actions keep
the 32/44 floors. - Reblock authority, subject, and outcome read from
words beside the reblock; removing colour and badge styling loses no
information. - Focus survives update and re-render; reblock controls are
reachable by keyboard with effect and point announced, Escape and close
do not silently commit, approve, reject, opt out, or decide the reblock
subject, a destructive edit confirms with focus on Cancel, and the
reblock change never strands focus or removes its value. - In forced-
colors, no identity or state signal was secretly carried by colour or
tint; under reduced-motion, reblock transitions still without moving
content. A surface that cannot be verified is recorded as unverified
with its owner and next step, never rounded up to a pass. Green CI alone
is never reblock, and code reading alone never passes an effect or
wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the denominator counted
on merged `dev`, script literals and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the variant,
control pattern, and state standard before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared reblock treatment and
the pilot surface in one pull request per subject branch, titled with
name and role; Frontend #2 adopts in its own sections. Variant,
semantics, effect, and parity change together, never the surface now and
parity later.
4. **Verify** — QA re-checks every named surface by keyboard, in
forced-colors, across collapse widths and both directions; the
denominator never silently shrinks, and a removed dialect needs scripted
proof of no consumption on the merged tree, including dynamically built
references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard result; the
manager gives the final verdict and exact merge order.
6. **Re-measure** — after the merge wave, affected tallies are
re-measured on the same denominators; screenshots are re-taken, never
carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 accepted `state.*` keys and exact
  FA/EN text of #77 are the single source for state text. No parallel
  system, synonymous key, or new hardcoded text may be created.
  Implementation wires the same 62 keys, adds `tuNoVitals` with the
  accepted #200 text, and removes the 29 dead keys only after proof of
  no consumption, with tests. Frontend #1 and Frontend #2 execute in
  their own sections; UI/UX owns text and acceptance; QA verifies. Zero
  of 62 keys are wired today. Reblock state and empty text follow the
  same standard; no reblock word is baked into markup in one language
  only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail drawer; the
  separate detail page is removed; dialog is only for confirmation or a
  limited form. Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and acceptance; QA verifies;
  Frontend #2 owns drawer connection only in its own sections. The
  reblock surface inside that drawer follows this process, and closing
  the drawer returns focus to the invoking action. This is a decision,
  not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger button
  (`app.js:260`) and the shadowed `setBtnLoading` (`app.js:117` versus
  `1542`) with dead `aria-busy` block reblock sign-off in every section
  until closed with merged evidence. No reblock change waives either
  gate; a destructive reblock action still confirms with focus on
  Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting) stand.
  No stale threshold or point is invented; D3/D12/Q1 require Backend/QA
  evidence, so no reblock surface labels a thing a reblock, urgent,
  scarce, or socially proven from an invented presentation-point
  comparison, and no bulk-action reblock pattern is introduced under D1.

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
reblock score. The reblock change names the single denominator it moves;
moving a tally requires merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2 one
family with named variants and semantics only, C3 reblock requester or
trigger, original blocker, reblock authority, and block and blocked-
action identity in words, C4 declaring source or rule, reblock requester
or trigger, original blocker, reblock authority, subject, block
identity, blocked action, grounds, evidence, reblock scope, conditions,
effective time, newly blocked and still-available actions, outcome, basis and
uncertainty, freshness and expiry, unblock and appeal path, scope,
limits, risks and warnings, commit path, cancel path, proof of non-
commit beyond re-imposing the named block, owner, residual obligation,
exit, verification, and consequence and named states stated, C5
direction and values honest in FA/RTL and EN/LTR, C6 keyboard, touch,
RTL, and forced-colors, C7 P0 gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is the only
pass; family and semantics, reblock authority and subject identity,
declaring source or rule, reblock requester or trigger, prior unblock, lift, expiry, or never-blocked state, original
blocker, reblock authority, subject, block identity, blocked action,
grounds, evidence, reblock scope, conditions, effective time, newly blocked
and still-available actions, outcome, basis and uncertainty, freshness and
expiry, unblock and appeal path, scope, limits, risks and warnings,
commit path, cancel path, proof of non-commit beyond re-imposing the named
block, owner, residual obligation, exit, verification, and consequence,
direction, and keyboard/touch/RTL/forced-colors are partial because the
Blocked, Block lifted, and Unlock to Replace labels read in words while
the declaring source or rule, reblock requester or trigger, prior unblock, lift, expiry, or never-blocked state, original
blocker, reblock authority, subject, block identity, blocked action,
grounds, evidence, reblock scope, conditions, effective time, newly blocked
and still-available actions, outcome, basis and uncertainty, freshness and
expiry, unblock and appeal path, scope, limits, risks and warnings,
commit path, cancel path, proof of non-commit beyond re-imposing the named
block, owner, residual obligation, exit, verification, and consequence
never appear together, with unknown, loading, and failed collapsed into
absences, gate reasons carried only in title attributes, and no forced-
colors layer, while both P0 gates and screenshot evidence fail in every
section. Screenshots are **0/108**; no section acceptance, compliance,
or reblock is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| RBK1 | Manager verdict adopting this reblock process | Manager, UI/UX |
| RBK2 | One reblock family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| RBK3 | Declaring source or rule, reblock requester or trigger, prior unblock, lift, expiry, or never-blocked state, original blocker, reblock authority, subject, block identity, blocked action, grounds, evidence, reblock scope, conditions, effective time, newly blocked and still-available actions, outcome, basis and uncertainty, freshness and expiry, unblock and appeal path, scope, limits, risks and warnings, commit path, cancel path, proof of non-commit beyond re-imposing the named block, owner, residual obligation, exit, verification, and consequence, residual defects, and consequence declared for every variant, FA and EN | Frontend #1, Backend |
| RBK4 | Reblock requester or trigger, original blocker, reblock authority, block, grounds, newly blocked actions, and outcome in words beside the subject, never silent reblock or a collapsed reblock label | Frontend #1, QA |
| RBK5 | Unknown, loading, failed, inadmissible, granted, refused, partial, and withdrawn reblock states named, outcome recorded or not | Frontend #2, Backend |
| RBK6 | Direction parity visual/DOM/tab/assistive, subject-to-reblock authority-to-reblock-scope-to-conditions-to-outcome order both directions | Frontend #2, UI/UX |
| RBK7 | One control pattern per variant, consequence and exit before commit, focus survival | Frontend #1, QA |
| RBK8 | Reblock state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| RBK9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| RBK10 | Produce the 108 screenshots before any reblock sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be adopted
before the next reblock, unblock, lift, stay, appeal, verdict, gate, unlock,
enable, expiry, resume, failback, retry, override, exception, waiver,
escalation, review, approval, acceptance, sign-off, QA, merge, apply,
commit, save, undo, rollback, restore, reset, backup, update,
credential, capture, remapping, keybinding, shortcut, command palette,
navigation, dialog, drawer, toast, banner, or feedback change so
variant, declaring source or rule, reblock requester or trigger,
original blocker, reblock authority, subject, block identity, blocked
action, grounds, evidence, reblock scope, conditions, effective time,
newly blocked and still-available actions, outcome, basis and uncertainty,
freshness and expiry, unblock and appeal path, scope, limits, risks and
warnings, commit path, cancel path, proof of non-commit beyond re-imposing
the named block, owner, residual obligation, exit, verification, and
consequence apply from the start. It takes its exact place after a fresh
manager verdict; the design-docs index update remains last, after a
recount.
