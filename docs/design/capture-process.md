# Capture process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (capture presentation, naming,
chord and sequence identity, discoverability, conflict and capture
presentation, keyboard and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs every
capture relied on by an operator — the governed temporary
listening state that records one named input event, chord,
sequence, gesture, or selection for a named operator, purpose,
and scope, previews exactly what was recorded, and commits
nothing until the operator confirms, while an equivalent
non-capture path remains available — and proof it was a capture rather than a
command palette, navigation, orientation, a landmark, breadcrumb,
deep link, search, in-widget key handling, text entry, an
operating-system or browser chord, override, waiver, exception,
consent, permission, dismissal, decline, deferral, snooze, reminder,
notification, mandate, default, scheduling, expiry, or silent
steering: the declaring source or rule, operator, subject, chord or
sequence, action invoked, alternative path, reason, basis and
evidence, scope and limits, point or condition, scope window,
version and expiry, channel, effect of using, ignoring, disabling
or opting out, completion criteria, proof, acknowledgement,
residual obligation, and partial, conditional, repeated,
interrupted, superseded, stale or never-established state. It is
distinct from command palette, navigation, orientation, landmark,
breadcrumb, walkthrough, tutorial, guidance, hint, suggestion,
recommendation, nudge, onboarding, wizard, help, decline, dismissal,
opt-out, withdrawal, consent, permission, acknowledgement,
notification, reminder, escalation, remedy, recovery, expiry,
scheduling, and deletion: a command palette is a searchable surface
of actions, navigation moves the operator, orientation states where
the operator is, search finds candidates, in-widget keys operate
the focused widget, text entry edits a value, an override replaces
a published value, a waiver releases an obligation, consent grants
permission, a reminder re-presents an existing obligation, a
notification delivers a message, a mandate removes choice, a
default pre-selects it, scheduling creates planned work, and expiry
ends a surface by time, while a capture only records a candidate input for one named
purpose, without itself invoking the bound action, committing
any mapping or value, discharging the underlying obligation,
changing the default, narrowing the available alternatives, or
raising the price of the alternative path — its exact declaring
source or rule, operator, subject, chord or sequence, action
invoked, alternative path, alternatives, basis and uncertainty,
scope, point or condition, scope limit, channel, effect of using,
ignoring, disabling, or opting out, quantifier (this one, each,
both, all, or none), completion criteria, proof, owner,
acknowledgement, residual obligation, exit, and what it does not
cover. A Ctrl, Cmd, Alt, Shift, function-key, or single-letter label
with no declaring source, action invoked, scope, alternative path,
and cost of disabling it is never by itself a governed capture, a
chord the browser or operating system owns is not a panel capture,
arrow, Enter, Space, Tab, and Escape handling inside a focused
widget is widget operation rather than a global capture, typing in
a field, terminal, or editor is text entry, a preselected option is
a default rather than a capture, a ranked preferred option is a
recommendation, closing a dialog or pressing Cancel is decline,
cancellation, or dismissal rather than a capture, a toast timing
out is expiry, a scheduled restart or backup is scheduling, a
Waiting label is pending, silence is never consent or refusal, and
a disabled or absent control is never by itself a capture. Capture
never executes the action it is listening for, never records a
password, token, recovery code, or other secret as its candidate,
and never commits a destructive, irreversible, credential, or
server-token change without the same confirmation, focus on
Cancel, and Backend safety check as its alternative path; a
capture that would do so directly is not a capture variant and
is forbidden under this process, and no single unmodified
character key is accepted as a candidate while the operator may
be typing. An operator can capture one candidate and leave every mapping
and value unchanged, cancel or let a capture expire with the
prior state exactly in force, and confirm a candidate on one
surface without its downstream consumers changing; absence of a
capture statement is never proof that anything was recorded,
resolved, scheduled, or still open unless the source, subject,
scope, point, and denominator are named. Two capture claims
derived from one capture, save, or push are never independent
claims. A private key, token, recovery code, or secret beside the
capture result is never capture text and is never re-shown. It
changes no surface, implements nothing, waives no gate, and claims
no sign-off. Open pull requests are pending and receive no credit;
only merged `dev` evidence counts, and the pending command-palette
and shortcuts audit is not credited here.
Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md), [responsive
layout](responsive-layout-standard.md), [navigation shell](navigation-shell-standard.md), [keyboard and focus audit](keyboard-focus-audit.md),
[component inventory](component-inventory.md), [modal and dialog](modal-dialog-standard.md), [open design decisions](open-design-decisions.md),
and [state copy FA/EN](state-copy-fa-en.md).


A capture is distinct from a shortcut, a keybinding, a
remapping, reset, unbind, import, recording, monitoring, a
screenshot, and ordinary input entry: a shortcut is one
invocation of a named action from a named chord, a keybinding
is the persistent declared mapping itself, a remapping is the
governed transition of that mapping, reset restores a declared
default set, unbind removes a mapping, import adopts a mapping
from another profile, recording or monitoring observes over
time, a screenshot records pixels, and input entry edits a
value, while a capture is the bounded listening state itself --
declaring source or rule, operator, purpose, subject, input
kind accepted, scope, start point, candidate recorded, preview
in words, timeout and expiry, cancel path, confirm path,
conflict state, persistence of the candidate (none until
confirm), and proof of what was and was not committed -- that
ends in exactly one of confirmed, cancelled, timed out, or
interrupted. A recorded candidate proves at most what input
arrived during the listening window, never a committed
mapping, value, consent, or conflict resolution; a DOM
capture-phase listener is event plumbing, never an operator
capture; capture never executes the bound action, never traps
the operator without a named cancel that works by keyboard,
touch, and pointer, never swallows input outside its declared
kind and scope, and a cancelled, timed-out, or interrupted
capture leaves the prior mapping and value exactly in force
and says so in words. A capture that would record a secret, or
commit a destructive, irreversible, credential, or
server-token change without the same confirmation, focus on
Cancel, and Backend safety check as its alternative path, is
not a capture variant and is forbidden, as is accepting a
single unmodified character key while the operator may be
typing. The listening state is announced in words and to
assistive technology when it starts, when a candidate arrives,
and when it ends, never by colour, pulsing, or position alone,
and focus returns to the named invoking control on every exit.

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Capture presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared capture treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Declaring source or rule, operator, subject, chord, action invoked, alternative path, alternatives, basis and evidence, confidence and uncertainty, scope, limits, point or condition, scope window and expiry, channel or surface, effect, use/ignore/disable/opt-out path, completion criteria, notification, proof, owner, acknowledgement, residual obligation, exit, verification, and consequence semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does not own a
fix. UI/UX does not implement panel code unless a manager task
explicitly expands scope. Backend publishes the declaring source or
rule, operator, subject, chord, action invoked, alternative
path, alternatives, basis and evidence, confidence and uncertainty,
scope, limits, point or condition, scope window and expiry,
channel or surface, effect, use/ignore/disable/opt-out path,
completion criteria, notification, proof, owner, acknowledgement,
residual obligation, exit, and verification; UI/UX states how that
capture is presented, named, and reached. Neither may invent the
other's half: the capture surface never states a chord, action,
alternative path, urgency, or completion Backend did not publish, and no
capture is derived from a failed fetch, a timeout, a disabled control,
a raw error string, or a guess that silence means consent, refusal,
or indifference. Credential and server-token capture semantics stay
with DevOps; Backend publishes the operator-facing capture fact, and
no capture invoking a credential or server-token action without its full alternative-path confirmation is offered at all.

## 2. Capture on merged `dev` today

No governed operator capture family ships, and no surface
declares a bounded listening state that records a candidate
input for preview and confirmation; the word is rebuilt per
surface under competing meanings. On merged `dev`, `capture`
appears only as DOM event plumbing -- capture-phase listeners
in `app.js:204`, `app.js:543`, `meshtabs.js:13`,
`meshtabs.js:4248`, and `topology.js:3099` -- never an
operator capture state; `remap` zero, `keybinding` zero,
`shortcut` is one (a comment about CLI subcommand aliases in
`app.js:5728`, not an operator capture), `hotkey` zero,
`accesskey` zero, `aria-keyshortcuts` zero,
`keydown` 30, `command palette` nine, and `forced-colors` zero,
while `dismiss` is 12, `cancel` 89, and `hint` 509. Whether a key
press is a capture, command-palette invocation, in-widget
operation, text entry, or a browser chord is carried by handler
choice and adjacency, and no surface names the declaring source or
rule, operator, subject, chord or sequence, action invoked,
alternative path, alternatives, basis and evidence, confidence and
uncertainty, scope, limits, point, scope limit, effect of using or
ignoring it, channel, use/ignore/disable/opt-out path, completion
criteria, proof, owner, acknowledgement, residual obligation, and
what the capture does not cover beside the control.
The command palette chord is the clearest would-be capture grammar
and still declares no capture. The palette button label switches
between the Mac command symbol and Ctrl K by platform
(`app.js:9438-9439`), one global handler toggles the palette on
Ctrl or Cmd with K and no Alt or Shift (`app.js:9512`), the palette
is a modal dialog (`index.html:3517`) whose items navigate, refresh,
open diagnostics, log out, and change appearance (`app.js:9440-9457`),
and opening is refused on the login surface or under another modal
(`app.js:9487-9493`). Yet no surface names the chord beside the
action in words with `aria-keyshortcuts`, its scope, its conflicts,
how it is disabled or remapped, or that the button remains the
alternative path, so capture, command palette, and navigation
share one undeclared chord.
In-widget keys form a second grammar, widget operation and capture
fused. Inside the palette input, ArrowDown and ArrowUp move the
selection and Enter runs it (`app.js:9503-9507`), selection is
announced through `aria-activedescendant` (`app.js:9479`, `9485`),
and mouse selection runs the same item (`app.js:9508-9509`). Yet no
surface names which keys are global, which belong to the focused
widget, and which are text entry, so a key that moves a list, a key
that types a letter, and a key that invokes an action share one
keydown word.
Onboarding, dialog close, and toast expiry form a third grammar,
leaving and capture fused. Onboarding offers Open Setup, Not Now,
and Dismiss (`app.js:1087-1091`), and Not Now and closing both write
one `quantum_onb_done` flag (`app.js:9376-9377`) that hides the card
(`9370-9372`); the confirmation dialog resolves one boolean with
initial focus on the danger button (`app.js:249-270`, `260`), and a
toast is removed by Dismiss, its lifetime timer, or queue pressure
(`app.js:52-61`). Yet no surface names whether any key invokes,
declines, defers, or only removes the surface, nor what a chord
would do while that dialog or toast is present, so capture,
dismissal, deferral, and expiry share one close.
Platform and layout form a fourth grammar, chord identity carried
by glyph alone. The only chord label found is the platform-switched
palette label (`app.js:9439`) with a comment that Ctrl+K still opens
the palette (`index.html:1351-1354`), while no surface states the
chord in FA and EN words, its behaviour on a Persian keyboard
layout, or its conflict with browser, operating-system, terminal,
and text-field keys, so the same chord can be a panel capture, a
browser command, or typed text depending on focus and layout.

## 3. The capture contract

- **Capture must earn its place.** The capture surface is presented
  only when it names a real, Backend-published declaring source or
  rule, operator, subject, chord, action invoked,
  alternative path, alternatives, basis and evidence, confidence and
  uncertainty, scope, limits, point or condition, scope window
  and expiry, channel or surface, effect, use/ignore/disable/opt-out
  path, completion criteria, notification, capture proof, owner,
  acknowledgement, residual obligation, exit, verifier,
  verification, and consequence, and a manager verdict records why
  that variant, rather than navigation, a landmark, breadcrumb,
  hint, state word, error label, suggestion, recommendation,
  default, scheduling, or direct labelling, carries the meaning.
  Capture never creates urgency, scarcity, social proof, a chord, a
  action, consent, or a completed capture Backend did not
  publish, never moves the operator by itself, never changes a
  default or preselects an option, never substitutes for a heading,
  caption, or empty state, and operational status is never carried
  by capture alone. Inventing the capture dialect per section, and
  calling navigation, orientation, landmark, breadcrumb, deep link,
  search, internal skip, override, waiver, exception, walkthrough,
  tutorial, guidance, hint, suggestion, recommendation, nudge,
  onboarding, wizard, help, default, mandate, decline, dismissal,
  scheduling, pending, expiry, and silence the same capture without
  declared semantics, are forbidden. Dark patterns are forbidden:
  confirm-shaming, false urgency or scarcity, invented social
  proof, hidden or unequal alternatives, preselection, obstruction,
  nagging past the scope limit, and making the alternative path costlier
  than using the capture.
- **One family, named variants, declared semantics.** Capture is
  exactly one of: global chord capture invoking a named action in a
  named scope; section chord capture active only in a named
  section; sequence capture of named keys in order with a named
  timeout; access-key capture to a named control; command-palette
  invocation chord, declared as palette invocation rather than the
  actions inside it; each with chord or sequence, action invoked,
  scope, and alternative path named; no-capture (no chord may invoke
  the action, named in words rather than hiding the path); stale or
  superseded capture; partial capture; conditional capture;
  repeated capture; disabled or opted-out capture; declared not
  capture — command palette contents, navigation, orientation,
  landmark, breadcrumb, deep link, search, in-widget key handling,
  text entry, browser or operating-system chord, override, waiver,
  exception, walkthrough, tutorial, guidance, hint, suggestion,
  recommendation, nudge, onboarding, wizard, help, ranking, default,
  mandate, reminder, notification, decline, dismissal, or
  scheduling; or internal handling declared as not capture
  (pending, hold, timer expiry, queue eviction, re-render hiding,
  failure, timeout, or silence). A capture that would invoke a
  destructive, irreversible, credential, or server-token action
  without the same confirmation and Backend safety check as its
  alternative path, or a single unmodified character key active
  while typing, is not a variant and is forbidden. Each variant
  states its declaring source or rule, operator, subject, chord or
  sequence, action invoked, alternative path, alternatives, basis
  and evidence, confidence and uncertainty, scope, limits, point or
  condition, expiry, effect of using, ignoring, disabling, or
  opting out, channel, use/ignore/disable/opt-out path, completion
  criteria, notification, proof, owner, acknowledgement, residual
  obligation, exit, and verification in the same declaration, names
  the chord in words and with `aria-keyshortcuts` where the platform
  supports it, declares conflict, capture, and disabling, and is
  never a second badge, toast, or bare dash in capture clothing.
- **Capture never shrinks silently.** Capture about one subject never
  by itself discharges the wider question: every capture names which
  chord is pressed, which action is invoked, which alternatives
  remain open now, what the alternative path costs (nothing, unless Backend
  publishes otherwise), and who still owes any residual obligation,
  partial capture is named partial in words, and a downstream
  acknowledgement never discharges an upstream residual obligation
  early. Capture wider than the declared scope, presented past its
  expiry, or naming a action outside the published limit is
  exceeded or still open, named in words, and never silently
  clamped, extended, or repeated.
- **Capture, partial capture, and not a capture are three facts.**
  Capture names a named declaring source or rule transparently
  stating chord, action invoked, and alternative path for the named
  subject inside its scope, limits, and point, with alternatives
  and the alternative path still available; partial capture names the part that
  is invoked and the part explicitly not invoked or still open;
  and not a capture names navigation, orientation, a landmark, a
  breadcrumb alone, a deep link, search, an internal skip, an
  override, a waiver, an exception, a walkthrough, tutorial,
  guidance, hint, suggestion, recommendation, nudge, onboarding,
  wizard, help, mandate, default, reminder, notification, decline,
  dismissal, expiry, scheduling, pending, or a thing never
  presented. Conditionally a capture, repeatedly presented,
  interrupted, resumed, left, opted out, superseded, undetermined,
  unreported, replaced, and not applicable are further distinct
  facts. Each is named in words and never collapsed into one badge,
  toast, dash, disabled control, or error signal. A capture is never
  merely hidden, preselected, required, resolved, or absent, consent
  or refusal is never inferred from silence, a timeout, or a
  vanished surface alone, and an operator inside a capture is never
  the owner by adjacency.
- **Source and point are stated in words, never silent capture.**
  Every surface names its declaring source or rule, operator,
  subject, chord, action invoked, alternative path,
  alternatives, basis and evidence, confidence and uncertainty,
  scope and limits, the point or condition, the scope window
  and expiry, the effect of using, ignoring, disabling, or opting
  out, the use/ignore/disable/opt-out path, completion criteria, the
  notification, the capture proof, the owner, the acknowledgement,
  the residual obligation, the verifier, the presentation time, and
  what the capture does not cover beside the control, in FA and EN.
  Latin technical values, times, and dates sit in `<bdi>`; counts,
  durations, and identifiers are never mirrored or reordered, and FA
  Jalali and EN Gregorian dates are never interchanged silently.
  Capture that cannot name its source or rule, chord,
  action, alternatives, and cost of the alternative path is not presented
  as capture.
- **Action, scope, and opt-out are explicit.** Action,
  chord, evidence, condition, and scope are different promises
  and are never interchanged: the surface states the subject, chord
  invoked, each action and why it matters, any basis offered
  and its uncertainty, which alternatives remain, what would
  withdraw the capture, what using, ignoring, and the alternative path each
  cost, how long it stays valid, what completes arrival, and how
  the operator leaves, defers, or opts out of the class. Using the alternative
  from capture is costless unless Backend publishes a real
  consequence in words; a stored flag never converts disabling into
  completion or consent; and capture is never presented as the
  decision itself.
- **Scheduling, pending, and expiry are not capture.** A scheduled
  restart or backup, a pending or Waiting label, a preselected
  default, timer expiry, queue eviction, re-render hiding,
  navigation away, and loss of focus happen without transparent
  capture and are named as such, never as a capture or acknowledged.
  An error or action prompt that must be seen follows the feedback
  standard and is not hidden into silence; where capture is allowed,
  every alternative remains reachable by a named path of equal
  dignity.
- **Disabling and opting out survive the capture.** Use, ignore,
  leave, defer, and opt-out paths are named before commit, remain
  reachable by keyboard, and carry equal dignity; none is hidden,
  shamed, or made costlier than using the capture. Focus after any
  choice lands on the action or a named successor, never on
  the document body by accident, and the result, including any
  scope or opt-out state, is announced in words.
- **Action integrity and non-interference.** Every capture names
  its action element or region in words, why it is shown, what the
  operator should notice, and what result is expected; chord and
  action identity are stated in words, never by glyph, colour,
  position, icon, or separator alone, a capture never fires while
  the operator is typing in a field, terminal, or editor unless
  that scope is the declared variant, never overrides a browser or
  operating-system chord silently, never traps focus, never blocks
  the underlying task beyond the declared modal behaviour, and never
  activates, edits, submits, or deletes beyond the named action on
  the operator's behalf. A missing, hidden, moved, disabled, or
  re-rendered action or subject pauses or ends the capture in
  words with a named alternative or exit path, never silently
  substitutes an unrelated action or claims the action was invoked.
  Disabling or capture restores the named prior chord, focus,
  scroll, and selection, or states in words what could not be
  restored, and a conflict with another declared chord is named in
  words before either chord is presented as available.
- **Binding identity, conflict, and persistence are explicit.**
  Every binding names its profile, chord or sequence in words and
  with `aria-keyshortcuts` where supported, bound action, scope,
  default or custom origin, persistence scope, and version; a
  conflict with another declared binding, a browser or
  operating-system chord, a terminal, or text entry is named in
  words before either binding is presented as available, and the
  resolution — keep, replace, unbind, or cancel — is the operator's
  named choice, never silent last-write-wins. Capture, unbinding,
  resetting to defaults, and importing a profile each state what
  changes, what is removed, what remains reachable by the
  alternative path, and how the prior mapping is restored, before
  commit; a binding that cannot persist where it claims to persist
  is named session-only in words, never presented as saved.
- **Capture, preview, commit, and undo are explicit.** Capture
  names the action, prior chord, scope, and cancel path before it
  listens, states in words that pressing keys during capture does
  not execute the action, and ends on a named commit, cancel,
  timeout, or conflict choice; preview shows prior chord, new
  chord, bound action, scope, conflicts, what stops working, and
  what remains reachable by the alternative path, in FA and EN
  words and with `aria-keyshortcuts` where supported, before
  commit. Commit is atomic for the named mapping: either the new
  mapping and its conflict resolution take effect together with
  proof, or the prior mapping remains exactly in force and the
  failure is named in words; a partial write is never presented
  as a capture. Undo restores the exact prior mapping, profile,
  scope, focus, scroll, and selection, or states in words what
  could not be restored, and reset and import each name every
  mapping they remove or replace before commit.
- **Keyboard, touch, direction, and forced-colors.** Capture
  controls are reachable and operable by keyboard, are discoverable beside the action they invoke, Escape
  behaviour is declared per variant and never silently uses,
  ignores, or decides the subject, and touch targets keep the 32px
  floor and 44px preferred size. Visual, DOM, tab, and assistive
  order agree in FA/RTL and EN/LTR, with the point beside the
  action identity in both directions and chord notation
  that does not reverse chord and action silently. In
  forced-colors, operator, subject, and action identity and
  state survive in system colours and words; under reduced-motion,
  capture still happens without moving content or implying a
  decision that did not happen.

## 4. Proposal gate

Every capture change is one record naming: the change class (add,
re-variant, re-word, restyle, remove); why navigation, a landmark,
breadcrumb, hint, state word, error label, suggestion,
recommendation, default, scheduling, or direct labelling cannot
carry the meaning as well; the declaring source or rule, operator,
subject, chord, action invoked, alternative path,
alternatives, basis and evidence, confidence and uncertainty,
scope, limits, point or condition, scope window and expiry,
effect, channel, use/ignore/disable/opt-out path, completion
criteria, notification, proof, owner, acknowledgement, residual
obligation, exit, verification anchor, and consequence semantics as
published by Backend, including what happens on silence, disabling,
failure, compromise, loss, expiry, replacement, partial or
conditional capture, interrupted, left, or opted-out capture, and
escalation and when the capture takes effect; the variant and its
control pattern and capture/partial-capture/not-a-capture standard; the
surfaces and sections affected; the declaring source or rule,
operator, subject, chord, action, point, scope, and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; capture wording in FA and EN;
truncation, wrap, and scroll behaviour; direction behaviour in
FA/RTL and EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the exact
merge commit to revert. A record missing any field is alternativeed, not
accepted. Repurposing capture to fake a decision, hide a still-open
thing, widen the capture silently, exceed the scope limit,
preselect an option, shame or obstruct the alternative path, shrink the
residual obligation silently, bypass a safety check, or carry state
is forbidden. No data, threshold, point, or effect is invented
here; a still-open claim stays unbuilt. An assessment without a
manager verdict changes nothing and receives no credit; a pending
pull request never moves a tally.

## 5. Capture verification, every change

Capture is per subject and point, never per prompt in isolation, in
FA and EN, light and dark.
- Every capture answer actually takes effect with its declared
  variant and semantics: the declared declaring source or rule,
  operator, subject, chord, action invoked, alternative
  path, alternatives, basis and evidence, confidence and
  uncertainty, scope, limits, point or condition, scope window
  and expiry, effect, channel, use/ignore/disable/opt-out path,
  completion criteria, notification, proof, owner, acknowledgement,
  residual obligation, and verification are present at that call
  site, verified in the rendered layout, not assumed from the
  control name.
- The result is announced with its declaring source or rule,
  subject, chord, action invoked, and point; capture, partial
  capture, and not a capture read in words, and empty, loading, and
  failed states are named, never an unpresented thing dressed as a
  capture or an expired toast dressed as a capture, a bare dash, a
  hidden hint, or a silently swallowed read.
- A destructive act on the capture is provably stated before commit
  with focus on Cancel, including the downstream residual
  obligation, and a still-open thing provably names its standing
  and point beside the control.
- Visual, DOM, tab, and assistive order agree in both directions;
  the value and its words stay together, capture order stays subject
  to operator to chord to action, and no capture/open,
  operator/subject, chord/action, or scope/elapsed pair is
  silently reversed.
- At 1440/1024/768/375 and 200% zoom, no declaring source or rule,
  operator, subject, chord, action invoked, scope, point,
  evidence, consequence, or action is hidden, clipped, or pushed
  into page horizontal scroll, and actions keep the 32/44 floors.
- Operator, subject, and action read from words beside the
  capture; removing colour and badge styling loses no information.
- Focus survives update and re-render; capture controls are reachable
  by keyboard with effect and point announced, Escape and close do
  not silently complete, ignore, opt out, or decide the subject, a
  destructive edit confirms with focus on Cancel, and the capture
  change never strands focus or removes its value.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion, capture
  transitions still without moving content.
A surface that cannot be verified is recorded as unverified with its
owner and next step, never rounded up to a pass. Green CI alone is
never capture acceptance, and code reading alone never passes an
effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the denominator counted on merged `dev`, script literals and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the variant, control pattern, and state standard before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared capture treatment and the pilot surface in one pull request per subject branch, titled with name and role; Frontend #2 adopts in its own sections. Variant, semantics, effect, and parity change together, never the surface now and parity later.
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
  of 62 keys are wired today. Capture state and empty text follow the
  same standard; no capture word is baked into markup in one language
  only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer shell
  and the agent-detail connection; UI/UX owns text and acceptance; QA
  verifies; Frontend #2 owns drawer connection only in its own sections.
  The capture surface inside that drawer follows this process, and
  closing the drawer returns focus to the invoking action. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm`
  initial focus on the danger button (`app.js:260`) and the shadowed
  `setBtnLoading` (`app.js:117` versus `1542`) with dead `aria-busy`
  block acceptance in every section until closed with merged evidence.
  No capture change waives either gate; a destructive capture action
  still confirms with focus on Cancel, and a busy action still announces
  busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale threshold or point is invented; D3/D12/Q1
  require Backend/QA evidence, so no capture surface labels a thing
  a capture, urgent, scarce, or socially proven from an invented
  presentation-point comparison, and no bulk-action capture pattern is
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
capture score. The capture change names the single denominator it
moves; moving a tally requires merged evidence re-measured on that
denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2 one
family with named variants and semantics only, C3 operator and
action identity in words, C4 declaring source or rule,
operator, subject, chord, action invoked, alternative path,
alternatives, basis and evidence, confidence and uncertainty,
scope, point or condition, scope window and expiry, effect,
channel, use/ignore/disable/opt-out path, completion criteria,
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
pass; family and semantics, operator and action identity,
declaring source or rule, operator, subject, action invoked,
action, alternative path, alternatives, basis and evidence,
confidence and uncertainty, scope, point or condition, scope
window and expiry, effect, channel, use/ignore/disable/opt-out path,
completion criteria, notification, proof, owner, acknowledgement and
named states, direction, and keyboard/touch/RTL/forced-colors are
partial because the command-palette chord, in-widget keys, onboarding,
and hint, dialog close, and toast expiry read in words while
declaring source or rule, operator, subject, action invoked,
action, alternative path, alternatives, basis and evidence, scope,
point, scope limit, effect of disabling, channel,
use/ignore/disable/opt-out path, completion criteria, notification,
proof, owner, acknowledgement, and residual obligation never appear
together, with unknown, loading, and failed collapsed into absences
and no forced-colors layer, while both P0 gates and screenshot
evidence fail in every section. Screenshots are **0/108**; no section
acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| CAP1 | Manager verdict adopting this capture process | Manager, UI/UX |
| CAP2 | One capture family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| CAP3 | Declaring source or rule, operator, subject, chord, action invoked, alternative path, alternatives, basis and evidence, confidence and uncertainty, scope, limits, point or condition, scope window and expiry, channel or surface, effect, use/ignore/disable/opt-out path, completion criteria, notification, proof, owner, acknowledgement, residual obligation, exit, verification, and consequence declared for every variant, FA and EN | Frontend #1, Backend |
| CAP4 | Operator, subject, and action in words beside the subject, never silent capture or a collapsed Not Now label | Frontend #1, QA |
| CAP5 | Unknown, loading, and failed capture states named, decision recorded or not | Frontend #2, Backend |
| CAP6 | Direction parity visual/DOM/tab/assistive, subject-to-operator-to-chord-to-action order both directions | Frontend #2, UI/UX |
| CAP7 | One control pattern per variant, consequence and exit before commit, focus survival | Frontend #1, QA |
| CAP8 | Capture state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| CAP9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| CAP10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next command palette, navigation, breadcrumb, landmark,
orientation, walkthrough, tutorial, guidance, hint, suggestion,
recommendation, default, wizard, onboarding, help, autopilot
decision, scheduling, dialog, drawer, toast, banner, or feedback
change so variant, declaring source or rule, operator, subject, chord,
action invoked, alternative path, alternatives,
basis and evidence, confidence and uncertainty, scope, point or
condition, scope window and expiry, channel or surface, effect,
use/ignore/disable/opt-out path, completion criteria, notification,
proof, owner, acknowledgement, and residual obligation apply from
the start. It takes its exact place after a fresh manager verdict;
the design-docs index update remains last, after a recount.
