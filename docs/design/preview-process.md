# Preview process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (preview presentation, naming,
before-and-after identity, difference and staleness presentation,
keyboard and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs every
preview relied on by an operator — the governed read-only
rendering of a named proposed state, plan, value, or artefact
before commit, showing exactly what would change, what would
not, on what evidence, and as of when, while committing nothing
and leaving an equivalent direct path available — and proof it
was a preview rather than a review, confirmation, validation,
test, simulation, dry run, apply, commit, save, screenshot,
thumbnail, diff, plan, recommendation, default, pending state,
or silent steering: the declaring source or rule, operator,
subject, current state, proposed state, difference, unchanged
remainder, basis and evidence, freshness and expiry, scope and
limits, risks and warnings, commit and cancel paths, proof
nothing was committed, and partial, conditional, repeated,
interrupted, superseded, stale, or never-established state. It
is distinct from review, confirmation, validation, testing,
simulation, dry run, diff, plan, apply, commit, save, undo,
rollback, restore, screenshot, thumbnail, recommendation,
suggestion, default, mandate, consent, permission, dismissal,
deferral, reminder, notification, scheduling, expiry, and
deletion: a review judges a proposal, confirmation authorises
it, validation checks it against rules, a test exercises a real
path, a simulation models behaviour, a dry run executes the
planning path without applying, a diff lists differences, a
plan orders intended actions, apply and commit change state,
save persists a value, undo reverses a commit, rollback returns
to a prior version, a screenshot records pixels, a thumbnail
shrinks an image, a recommendation ranks an option, a default
pre-selects it, consent grants permission, a reminder
re-presents an obligation, scheduling creates planned work,
and expiry ends a surface by time, while a preview only renders
the named proposal and its named difference read-only, without
itself judging, authorising, validating, testing, applying,
saving, discharging the underlying obligation, changing the
default, narrowing the alternatives, or raising the price of
the direct path — its exact declaring source or rule, operator,
subject, current state, proposed state, difference, unchanged
remainder, basis and uncertainty, freshness, scope, limits,
expiry, risks, commit path, cancel path, quantifier (this one,
each, both, all, or none), proof nothing was committed, owner,
residual obligation, exit, and what it does not cover. A scene
labelled preview, a review step, a JSON block, a plan table, a
slug shown beside a name field, or a resolved weight with no
declaring source, current state, difference, freshness, and
proof of non-commit is never by itself a governed preview; a
confirmation dialog is authorisation rather than preview, a
validation message is a rule result, a connection test is a
test, a dry-run diff is a dry run, an Apply button is commit,
a screenshot is evidence of pixels, a preselected option is a
default, a ranked preferred option is a recommendation,
closing a dialog or pressing Cancel is decline or dismissal,
a toast timing out is expiry, a scheduled restart or backup is
scheduling, a Waiting label is pending, silence is never
consent or refusal, and a disabled or absent control is never
by itself a preview. Preview never commits the change it
renders, never re-shows a password, token, recovery code, or
other secret as part of the proposal, and never lets a
destructive, irreversible, credential, or server-token change
proceed from preview without the same confirmation, focus on
Cancel, and Backend safety check as its direct path; a preview
that would do so directly is not a preview variant and is
forbidden under this process. An operator can view a preview
and leave every value unchanged, cancel or let a preview expire
with the prior state exactly in force, and commit from one
surface without downstream consumers changing; absence of a
preview statement is never proof that anything was proposed,
validated, applied, scheduled, or still open unless the source,
subject, scope, point, and denominator are named. Two preview
claims derived from one render, save, or push are never
independent claims. A private key, token, recovery code, or
secret beside the preview result is never preview text and is
never re-shown. It changes no surface, implements nothing,
waives no gate, and claims no sign-off. Open pull requests are
pending and receive no credit; only merged `dev` evidence
counts.
Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md), [responsive
layout](responsive-layout-standard.md), [navigation shell](navigation-shell-standard.md), [keyboard and focus audit](keyboard-focus-audit.md),
[component inventory](component-inventory.md), [modal and dialog](modal-dialog-standard.md), [open design decisions](open-design-decisions.md),
and [state copy FA/EN](state-copy-fa-en.md).

A preview is distinct from capture, shortcut, keybinding,
remapping, reset, unbind, and import as well: capture records a
candidate input, a shortcut invokes a named action from a named
chord, a keybinding is the persistent declared mapping, a
remapping is the governed transition of that mapping, reset
restores a declared default set, unbind removes a mapping, and
import adopts a mapping from another profile, while a preview
is the bounded read-only rendering itself — declaring source or
rule, operator, subject, current state, proposed state,
difference, unchanged remainder, basis and evidence, freshness
and expiry, risks and warnings, commit path, cancel path, and
proof of what was and was not committed — that ends in exactly
one of committed through its named path, cancelled, expired, or
superseded. A rendered proposal proves at most what the named
source computed at the named point, never a committed value,
consent, validation pass, test pass, or conflict resolution;
preview never executes the action it depicts, never traps the
operator without a named cancel that works by keyboard, touch,
and pointer, never hides a difference outside its declared
scope, and a cancelled, expired, or superseded preview leaves
the prior state exactly in force and says so in words. A
preview that would render a secret, or commit a destructive,
irreversible, credential, or server-token change without the
same confirmation, focus on Cancel, and Backend safety check
as its direct path, is not a preview variant and is forbidden.
The preview state is announced in words and to assistive
technology when it opens, when its proposal changes, and when
it ends, never by colour, pulsing, or position alone, and focus
returns to the named invoking control on every exit.

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Preview presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared preview treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Declaring source or rule, operator, subject, current state, proposed state, difference, unchanged remainder, basis and evidence, confidence and uncertainty, freshness and expiry, scope, limits, risks and warnings, commit and cancel semantics, proof of non-commit, owner, residual obligation, exit, verification, and consequence semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes the
declaring source or rule, operator, subject, current state,
proposed state, difference, unchanged remainder, basis and
evidence, confidence and uncertainty, freshness and expiry,
scope, limits, risks and warnings, commit and cancel semantics,
proof of non-commit, owner, residual obligation, exit, and
verification; UI/UX states how that preview is presented,
named, and reached. Neither may invent the other's half: the
preview surface never states a proposed value, difference,
freshness, risk, or completion Backend did not publish, and no
preview is derived from a failed fetch, a timeout, a disabled
control, a raw error string, or a guess that silence means
consent, refusal, or indifference. Credential and server-token
preview semantics stay with DevOps; Backend publishes the
operator-facing preview fact, and no preview of a credential
or server-token change without its full direct-path
confirmation is offered at all.

## 2. Preview on merged `dev` today

No governed operator preview family ships, and no surface
declares a bounded read-only rendering with current state,
proposed state, difference, unchanged remainder, freshness,
expiry, and proof of non-commit together; the word is rebuilt
per surface under competing meanings. In the panel script,
markup, and style files on merged `dev`, `preview` appears
seven times, `dry-run` twice, `simulate` six times (every one
inside a denial that values are simulated), `test connection`
twice, `validate` 20 times, `confirm` 164 times, `apply` 281
times, `cancel` 117 times, `diff` 35 times, `pending` 68
times, and `forced-colors` and `aria-keyshortcuts` zero.
Whether a surface is a preview, review, validation, test, dry
run, or commit is carried by handler choice and adjacency, and
no surface names the declaring source or rule, operator,
subject, current state, proposed state, difference, unchanged
remainder, basis and evidence, confidence and uncertainty,
freshness, expiry, scope, limits, risks, commit path, cancel
path, proof of non-commit, owner, residual obligation, and
what the preview does not cover beside the control.
The wizard review scene is the clearest would-be preview
grammar and still declares no preview. Step 3 draws what will
be made as it will run, labels the scene `preview`
(`app.js:7525-7534`), lists direction, wire, domain, disguise,
ports, and tunnel port (`app.js:7536-7543`), warns that saving
restarts the link or that a bundle must complete it on the
foreign server (`app.js:7544-7546`), and offers Back beside
Save and restart or Create the tunnel (`app.js:7547-7549`).
Yet no surface names the current state being replaced, the
exact difference, what remains unchanged, when the proposal
was computed, when it expires, or proof that viewing it
committed nothing, so preview, review, and commit share one
step.
Dry-run plans form a second grammar, preview and dry run
fused. Reverse-path diagnosis offers Show plan beside Apply
fix (`app.js:8492-8497`), one handler posts `apply` false or
true to the same endpoint (`app.js:8504-8508`), and the result
head reads Plan (nothing applied) only for a dry run
(`app.js:8510-8511`); Pasarguard offers Dry-run diff beside
Apply plan (`mesh.js:110`, `1583-1585`) through one reconcile
call (`mesh.js:1609-1610`, `1635-1647`), rendering action rows
and warnings, with an em dash when there are no rows. Yet no
surface names the proposal identity, the current state each
action replaces, the unchanged remainder, freshness, expiry,
or whether Apply reuses the exact previewed plan or recomputes
a new one, so preview, dry run, diff, plan, and commit share
one table.
Bundle review and resolved values form a third grammar,
partial preview and validation fused. The topology wizard
shows everything a bundle carried so the paste can be checked
before creating, while opaque bundles show only kind and a
preview (`topology.js:1938-1940`), listing topology, type,
server, port, transport, addresses, and forwarded ports when
parsed (`topology.js:1941-1958`) and a truncated bundle
otherwise (`topology.js:1955-1957`); the setup wizard resolves
weights as a preview before review and create (`wizard.js:6-11`,
`33`). Yet no surface names which fields were validated by the
server, which were merely parsed locally, what is hidden
inside the opaque remainder, or when the rendering goes stale,
so preview, parse, validation, and review share one list.
Artefact rendering forms a fourth grammar, preview and output
fused. A client config renders as a JSON preview block
(`quantum-mesh.css:297-303`, `mesh.js:1890-1894`) beside Copy
and Download, the name step previews the slug the creation
endpoint enforces beside the rule text
(`enterprise.css:1483-1489`), and the Persian dictionary renders
preview as «پیش‌نمایش» (`i18n-fa.js:2882`). Yet no surface names
whether the artefact is current, proposed, or already
committed, which secrets were withheld, what copying or
downloading commits, or how the rendering is refreshed, so
preview, output, export, and commit share one block.

## 3. The preview contract

- **Preview must earn its place.** The preview surface is
  presented only when it names a real, Backend-published
  declaring source or rule, operator, subject, current state,
  proposed state, difference, unchanged remainder, basis and
  evidence, confidence and uncertainty, freshness and expiry,
  scope, limits, risks and warnings, commit path, cancel path,
  proof of non-commit, owner, residual obligation, exit,
  verifier, verification, and consequence, and a manager
  verdict records why that variant, rather than review,
  confirmation, validation, a test, a diff, a plan, a state
  word, an error label, a recommendation, a default,
  scheduling, or direct labelling, carries the meaning.
  Preview never creates urgency, scarcity, social proof, a
  proposed value, consent, or a completed change Backend did
  not publish, never moves the operator by itself, never
  changes a default or preselects an option, never substitutes
  for a heading, caption, or empty state, and operational
  status is never carried by preview alone. Inventing the
  preview dialect per section, and calling review,
  confirmation, validation, testing, simulation, dry run,
  diff, plan, apply, commit, save, undo, rollback, screenshot,
  thumbnail, recommendation, suggestion, default, mandate,
  consent, dismissal, scheduling, pending, expiry, and silence
  the same preview without declared semantics, are forbidden.
  Dark patterns are forbidden: confirm-shaming, false urgency
  or scarcity, invented social proof, hidden or unequal
  alternatives, preselection, obstruction, nagging past the
  scope limit, and making the direct path costlier than using
  the preview.
- **One family, named variants, declared semantics.** Preview
  is exactly one of: proposal preview rendering current and
  proposed state with their difference; plan preview rendering
  ordered intended actions without applying them; artefact
  preview rendering a named generated value or document before
  copy, download, or commit; value preview rendering one
  resolved or cleaned value beside its rule; scene preview
  rendering how a named subject would run, labelled as
  proposal rather than live state; no-preview (no proposal may
  be rendered before commit, named in words rather than hiding
  the path); stale or superseded preview; partial preview;
  conditional preview; repeated preview; disabled or opted-out
  preview; declared not preview — review, confirmation,
  validation, test, simulation, dry run, diff, plan, apply,
  commit, save, undo, rollback, restore, screenshot, thumbnail,
  recommendation, suggestion, default, mandate, consent,
  permission, reminder, notification, dismissal, deferral, or
  scheduling; or internal handling declared as not preview
  (pending, hold, timer expiry, queue eviction, re-render
  hiding, failure, timeout, or silence). A preview that would
  commit a destructive, irreversible, credential, or
  server-token change without the same confirmation and
  Backend safety check as its direct path, or render a secret,
  is not a variant and is forbidden. Each variant states its
  declaring source or rule, operator, subject, current state,
  proposed state, difference, unchanged remainder, basis and
  evidence, confidence and uncertainty, freshness and expiry,
  scope, limits, risks and warnings, commit path, cancel path,
  proof of non-commit, owner, residual obligation, exit, and
  verification in the same declaration, and is never a second
  badge, toast, or bare dash in preview clothing.
- **Preview never shrinks silently.** Preview about one
  subject never by itself discharges the wider question: every
  preview names which subject is proposed, which fields change,
  which remain unchanged, which alternatives remain open now,
  what the direct path costs (nothing, unless Backend
  publishes otherwise), and who still owes any residual
  obligation; partial preview is named partial in words, and a
  downstream acknowledgement never discharges an upstream
  residual obligation early. Preview wider than the declared
  scope, presented past its expiry, or naming a change outside
  the published limit is exceeded or still open, named in
  words, and never silently clamped, extended, or repeated.
- **Preview, partial preview, and not a preview are three
  facts.** Preview names a named declaring source or rule
  transparently stating current state, proposed state, and
  difference for the named subject inside its scope, limits,
  and freshness window, with alternatives and the direct path
  still available; partial preview names the part rendered and
  the part explicitly not rendered, opaque, or still open; and
  not a preview names review, confirmation, validation, a
  test, simulation, dry run, diff, plan, apply, commit, save,
  undo, rollback, screenshot, thumbnail, recommendation,
  suggestion, default, mandate, consent, reminder,
  notification, dismissal, expiry, scheduling, pending, or a
  thing never presented. Conditionally a preview, repeatedly
  presented, interrupted, resumed, left, opted out,
  superseded, undetermined, unreported, replaced, and not
  applicable are further distinct facts. Each is named in
  words and never collapsed into one badge, toast, dash,
  disabled control, or error signal. A preview is never merely
  hidden, preselected, required, resolved, or absent, consent
  or refusal is never inferred from silence, a timeout, or a
  vanished surface alone, and an operator inside a preview is
  never the owner by adjacency.
- **Source and freshness are stated in words, never silent
  preview.** Every surface names its declaring source or rule,
  operator, subject, current state, proposed state,
  difference, unchanged remainder, basis and evidence,
  confidence and uncertainty, scope and limits, the computed
  point, the freshness window and expiry, risks and warnings,
  the commit path, the cancel path, proof of non-commit, the
  owner, the residual obligation, the verifier, the
  presentation time, and what the preview does not cover
  beside the control, in FA and EN. Latin technical values,
  times, and dates sit in `<bdi>`; counts, durations, and
  identifiers are never mirrored or reordered, and FA Jalali
  and EN Gregorian dates are never interchanged silently.
  Preview that cannot name its source or rule, current state,
  proposed state, difference, and freshness is not presented
  as preview.
- **Difference, scope, and exit are explicit.** Current state,
  proposed state, difference, evidence, condition, and scope
  are different promises and are never interchanged: the
  surface states the subject, each field that changes and why
  it matters, each field that does not, any basis offered and
  its uncertainty, which alternatives remain, what would
  withdraw or supersede the preview, what viewing, cancelling,
  and the direct path each cost, how long it stays valid, what
  completes arrival, and how the operator leaves, defers, or
  opts out of the class. Using the direct path from preview is
  costless unless Backend publishes a real consequence in
  words; a stored flag never converts viewing into completion
  or consent; and preview is never presented as the decision
  itself.
- **Scheduling, pending, and expiry are not preview.** A
  scheduled restart or backup, a pending or Waiting label, a
  preselected default, timer expiry, queue eviction, re-render
  hiding, navigation away, and loss of focus happen without
  transparent preview and are named as such, never as a
  preview or acknowledged. An error or action prompt that must
  be seen follows the feedback standard and is not hidden into
  silence; where preview is allowed, every alternative remains
  reachable by a named path of equal dignity.
- **Cancelling and opting out survive the preview.** View,
  cancel, leave, defer, and opt-out paths are named before
  commit, remain reachable by keyboard, and carry equal
  dignity; none is hidden, shamed, or made costlier than using
  the preview. Focus after any choice lands on the subject or
  a named successor, never on the document body by accident,
  and the result, including any scope or opt-out state, is
  announced in words.
- **Proposal integrity and non-interference.** Every preview
  names its subject element or region in words, why it is
  shown, what the operator should notice, and what result is
  expected; current and proposed identity are stated in words,
  never by glyph, colour, position, icon, or separator alone,
  a preview never commits while the operator is merely
  viewing, scrolling, or copying unless that commit is the
  declared variant, never overrides a browser or
  operating-system chord silently, never traps focus, never
  blocks the underlying task beyond the declared modal
  behaviour, and never activates, edits, submits, or deletes
  beyond the named commit on the operator's behalf. A missing,
  hidden, moved, disabled, or re-rendered subject pauses or
  ends the preview in words with a named alternative or exit
  path, never silently substitutes an unrelated proposal or
  claims the change was applied. Cancelling or expiring
  restores the named prior value, focus, scroll, and selection,
  or states in words what could not be restored, and a
  conflict with a newer proposal is named in words before
  either preview is presented as current.
- **Identity, staleness, and persistence are explicit.** Every
  preview names its proposal identity, subject, current and
  proposed state in words, scope, origin, persistence scope,
  and version; staleness from a newer current state, a changed
  input, or an expired freshness window is named in words
  before the preview is presented as committable, and the
  resolution — refresh, keep viewing read-only, or cancel — is
  the operator's named choice, never silent last-write-wins.
  Viewing, refreshing, cancelling, and committing each state
  what changes, what is removed, what remains reachable by the
  direct path, and how the prior state is restored, before
  commit; a preview that cannot persist where it claims to
  persist is named session-only in words, never presented as
  saved.
- **Preview, commit, and undo are explicit.** Preview names
  the subject, current state, proposed state, difference,
  unchanged remainder, risks, scope, freshness, and cancel
  path before commit, and states in words that viewing does
  not apply the change. Commit applies exactly the previewed
  proposal identity, or names in words that it recomputed a
  different proposal and previews that difference first;
  commit is atomic for the named change: either the proposed
  state and its conflict resolution take effect together with
  proof, or the prior state remains exactly in force and the
  failure is named in words; a partial write is never
  presented as a preview. Undo restores the exact prior state,
  scope, focus, scroll, and selection, or states in words what
  could not be restored, and reset and import each name every
  value they remove or replace before commit.
- **Keyboard, touch, direction, and forced-colors.** Preview
  controls are reachable and operable by keyboard, are
  discoverable beside the subject they depict, Escape
  behaviour is declared per variant and never silently
  commits, ignores, or decides the subject, and touch targets
  keep the 32px floor and 44px preferred size. Visual, DOM,
  tab, and assistive order agree in FA/RTL and EN/LTR, with
  current state before proposed state in both directions and
  difference notation that does not reverse current and
  proposed silently. In forced-colors, operator, subject, and
  current/proposed identity and state survive in system
  colours and words; under reduced-motion, preview still
  happens without moving content or implying a decision that
  did not happen.

## 4. Proposal gate

Every preview change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why review,
confirmation, validation, a test, a diff, a plan, a state word,
an error label, a recommendation, a default, scheduling, or
direct labelling cannot carry the meaning as well; the
declaring source or rule, operator, subject, current state,
proposed state, difference, unchanged remainder, basis and
evidence, confidence and uncertainty, freshness and expiry,
scope, limits, risks and warnings, commit path, cancel path,
proof of non-commit, owner, residual obligation, exit,
verification anchor, and consequence semantics as published by
Backend, including what happens on silence, cancelling,
failure, compromise, loss, expiry, replacement, partial or
conditional preview, interrupted, left, or opted-out preview,
and escalation and when the preview takes effect; the variant
and its control pattern and preview/partial-preview/not-a-preview
standard; the surfaces and sections affected; the declaring
source or rule, operator, subject, current state, proposed
state, point, scope, and call-site denominator counted on
merged `dev` before the change, script-injected markup
included; preview wording in FA and EN; truncation, wrap, and
scroll behaviour; direction behaviour in FA/RTL and EN/LTR;
the executing and accepting owners; the single denominator
that will move; and the rollback, which is the exact merge
commit to revert. A record missing any field is returned, not
accepted. Repurposing preview to fake a decision, hide a
still-open thing, widen the preview silently, exceed the scope
limit, preselect an option, shame or obstruct the direct path,
shrink the residual obligation silently, bypass a safety
check, or carry state is forbidden. No data, threshold, point,
or effect is invented here; a still-open claim stays unbuilt.
An assessment without a manager verdict changes nothing and
receives no credit; a pending pull request never moves a
tally.

## 5. Preview verification, every change

Preview is per subject and point, never per prompt in
isolation, in FA and EN, light and dark.
- Every preview answer actually takes effect with its declared
  variant and semantics: the declared declaring source or
  rule, operator, subject, current state, proposed state,
  difference, unchanged remainder, basis and evidence,
  confidence and uncertainty, freshness and expiry, scope,
  limits, risks and warnings, commit path, cancel path, proof
  of non-commit, owner, residual obligation, and verification
  are present at that call site, verified in the rendered
  layout, not assumed from the control name.
- The result is announced with its declaring source or rule,
  subject, current state, proposed state, and point; preview,
  partial preview, and not a preview read in words, and empty,
  loading, and failed states are named, never an unpresented
  thing dressed as a preview or an expired toast dressed as a
  preview, a bare dash, a hidden hint, or a silently swallowed
  read.
- A destructive act from the preview is provably stated before
  commit with focus on Cancel, including the downstream
  residual obligation, and a still-open thing provably names
  its standing and point beside the control.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, preview
  order stays subject to operator to current to proposed, and
  no preview/open, operator/subject, current/proposed, or
  scope/elapsed pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no declaring source or
  rule, operator, subject, current state, proposed state,
  scope, point, evidence, consequence, or action is hidden,
  clipped, or pushed into page horizontal scroll, and actions
  keep the 32/44 floors.
- Operator, subject, and current/proposed state read from
  words beside the preview; removing colour and badge styling
  loses no information.
- Focus survives update and re-render; preview controls are
  reachable by keyboard with effect and point announced,
  Escape and close do not silently commit, ignore, opt out, or
  decide the subject, a destructive edit confirms with focus
  on Cancel, and the preview change never strands focus or
  removes its value.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion, preview
  transitions still without moving content.
A surface that cannot be verified is recorded as unverified
with its owner and next step, never rounded up to a pass.
Green CI alone is never preview acceptance, and code reading
alone never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the denominator counted on merged `dev`, script literals and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the variant, control pattern, and state standard before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared preview treatment and the pilot surface in one pull request per subject branch, titled with name and role; Frontend #2 adopts in its own sections. Variant, semantics, effect, and parity change together, never the surface now and parity later.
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
  of 62 keys are wired today. Preview state and empty text
  follow the same standard; no preview word is baked into
  markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only
  for confirmation or a limited form. Frontend #1 owns both
  the drawer shell and the agent-detail connection; UI/UX owns
  text and acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. The preview surface
  inside that drawer follows this process, and closing the
  drawer returns focus to the invoking action. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No preview change waives either gate; a
  destructive preview action still confirms with focus on
  Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold or point is invented;
  D3/D12/Q1 require Backend/QA evidence, so no preview surface
  labels a thing a preview, urgent, scarce, or socially proven
  from an invented presentation-point comparison, and no
  bulk-action preview pattern is introduced under D1.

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
one preview score. The preview change names the single
denominator it moves; moving a tally requires merged evidence
re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named,
C2 one family with named variants and semantics only, C3
operator and subject identity in words, C4 declaring source
or rule, operator, subject, current state, proposed state,
difference, unchanged remainder, basis and evidence,
confidence and uncertainty, freshness and expiry, scope,
limits, risks and warnings, commit path, cancel path, proof
of non-commit, owner, residual obligation, and named states
stated, C5 direction and values honest in FA/RTL and EN/LTR,
C6 keyboard, touch, RTL, and forced-colors, C7 P0 gate
closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership is
the only pass; family and semantics, operator and subject
identity, declaring source or rule, current state, proposed
state, difference, unchanged remainder, basis and evidence,
freshness and expiry, scope, limits, risks, commit and cancel
paths, proof of non-commit, owner, residual obligation and
named states, direction, and keyboard/touch/RTL/forced-colors
are partial because the wizard scene, dry-run plans, bundle
review, resolved values, and artefact rendering read in words
while declaring source or rule, operator, subject, current
state, proposed state, difference, unchanged remainder, basis
and evidence, freshness, expiry, scope, limits, risks, commit
path, cancel path, proof of non-commit, owner, and residual
obligation never appear together, with unknown, loading, and
failed collapsed into absences and no forced-colors layer,
while both P0 gates and screenshot evidence fail in every
section. Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| PVW1 | Manager verdict adopting this preview process | Manager, UI/UX |
| PVW2 | One preview family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| PVW3 | Declaring source or rule, operator, subject, current state, proposed state, difference, unchanged remainder, basis and evidence, confidence and uncertainty, freshness and expiry, scope, limits, risks and warnings, commit path, cancel path, proof of non-commit, owner, residual obligation, exit, verification, and consequence declared for every variant, FA and EN | Frontend #1, Backend |
| PVW4 | Operator, subject, and current/proposed state in words beside the subject, never silent preview or a collapsed preview label | Frontend #1, QA |
| PVW5 | Unknown, loading, and failed preview states named, decision recorded or not | Frontend #2, Backend |
| PVW6 | Direction parity visual/DOM/tab/assistive, subject-to-operator-to-current-to-proposed order both directions | Frontend #2, UI/UX |
| PVW7 | One control pattern per variant, consequence and exit before commit, focus survival | Frontend #1, QA |
| PVW8 | Preview state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| PVW9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| PVW10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should
be decided before the next preview, review, confirmation,
validation, test, simulation, dry-run, diff, plan, apply,
commit, save, undo, rollback, restore, backup, update,
credential, capture, remapping, keybinding, shortcut, command
palette, navigation, dialog, drawer, toast, banner, or
feedback change so variant, declaring source or rule,
operator, subject, current state, proposed state, difference,
unchanged remainder, basis and evidence, confidence and
uncertainty, freshness and expiry, scope, limits, risks and
warnings, commit path, cancel path, proof of non-commit,
owner, and residual obligation apply from the start. It takes
its exact place after a fresh manager verdict; the design-docs
index update remains last, after a recount.
