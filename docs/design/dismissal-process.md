# Dismissal process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (dismissal presentation, naming,
variants, surface and subject identity, acknowledgement, keyboard and
touch behaviour, and visual acceptance). Scope: the six sections
`dashboard`, `agents`, `topologies`, `tunnels`, `cores`, and
`benchmark`. This document governs every dismissal relied on by an
operator — a named actor removing a named surface about a named subject,
and the proof that it was dismissed rather than declined, rejected,
refused, cancelled, deferred, expired, auto-removed, or merely hidden by
re-render: the actor, the surface, the subject and exact thing
dismissed, the scope and limits, whether dismissal is for this view,
this session, or permanently, the reappearance rule, the effect and what
remains open, any undo or reopen path, who is notified, the proof and
acknowledgement, the residual obligation, and what happens when
dismissal is partial, conditional, repeated, undone, superseded, or
never established. It is distinct from decline, rejection, refusal,
cancellation, deferral, opt-out, withdrawal, consent, permission,
acknowledgement, notification, escalation, de-escalation, remedy,
recovery, expiry, and deletion: decline is an actor deliberately not
accepting a named thing not yet accepted, rejection is a judge finding a
submitted thing unfit, refusal is an authority not permitting a named
act, cancellation stops work already accepted or in progress, deferral
postpones a decision to a named later point, opt-out leaves an ongoing
arrangement, and consent grants permission, while dismissal governs
removing a surface — its exact actor, surface, subject, thing dismissed,
scope, persistence, reappearance rule, effect, undo or reopen path,
notification, quantifier (this one, each, both, all, or none), proof,
owner, acknowledgement, residual obligation, undo, exit, and what it
does not cover. Closing a dialog is never by itself dismissal of its
subject, pressing Cancel is decline or cancellation rather than
dismissal, a toast timing out is expiry rather than dismissal, a surface
vanishing on re-render is never by itself dismissal, silence is never
dismissal, and a disabled or absent control is never by itself
dismissal. An actor can dismiss one surface and keep another, dismiss
for one subject and not its downstream consumers, and dismiss an
optional hint while an existing obligation remains fully in force;
absence of a dismissal statement is never proof that the thing was
accepted, declined, resolved, or still open unless the actor, surface,
subject, scope, persistence, and denominator is named. Two dismissal
claims derived from one click, poll, or push are never independent
claims. A private key, token, recovery code, or secret beside the
dismissal result is never dismissal text and is never re-shown. It
changes no surface, implements nothing, waives no gate, and claims no
sign-off. Open pull requests are pending and receive no credit; only
merged `dev` evidence counts.
Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md), [responsive
layout](responsive-layout-standard.md), [navigation shell](navigation-shell-standard.md), [keyboard and focus audit](keyboard-focus-audit.md),
[component inventory](component-inventory.md), [modal and dialog](modal-dialog-standard.md), [open design decisions](open-design-decisions.md),
and [state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Dismissal presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared dismissal treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Actor, surface, subject, thing dismissed, scope, limits, persistence, reappearance rule, effect, undo or reopen path, notification, proof, owner, acknowledgement, residual obligation, undo, exit, verification, and consequence semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does not own a
fix. UI/UX does not implement panel code unless a manager task
explicitly expands scope. Backend publishes the actor, surface, subject,
thing dismissed, scope, limits, persistence, reappearance rule, effect,
undo or reopen path, notification, proof, owner, acknowledgement,
residual obligation, undo, exit, and verification; UI/UX states how that
dismissal is presented, named, and reached. Neither may invent the
other's half: the dismissal surface never states dismissed, partially
dismissed, or not dismissed that Backend did not publish, and no
dismissal is derived from a failed fetch, a timeout, a disabled control,
a raw error string, or a guess that silence means dismissed. Credential
and server-token dismissal semantics stay with DevOps; Backend publishes
the operator-facing dismissal fact.

## 2. Dismissal on merged `dev` today

No dismissal component ships, and removing a surface is rebuilt per
surface under competing words. Across the twenty-one panel script,
markup, and style files checked on merged `dev`, `dismiss` appears 12
times, `declin` zero, `cancel` 117, and `forced-colors` zero; in
`app.js` alone `dismiss` appears 10 times and `dismissal` zero. Whether
a vanished surface was dismissed by the operator, expired on a timer,
was pushed out by a queue limit, was hidden by re-render, or carried a
decision such as decline or cancellation is carried by adjacency and
local labels, and no surface names the actor, surface, subject, thing
dismissed, scope, persistence, reappearance rule, effect, undo or reopen
path, notification, proof, owner, residual obligation, and what the
dismissal does not cover beside the control it stands over.
Toast dismissal is the broadest grammar and still only a close button. A
toast carries a `×` button labelled Dismiss that fades and removes the
element (`app.js:52-57`), yet the same removal runs on a life timer
(`app.js:61`) and the oldest toast is removed when more than four are
queued (`app.js:60`), so operator dismissal, expiry, and queue eviction
share one disappearance and the operator cannot tell whether the subject
was acknowledged, merely aged out, or never seen. No surface names the
persistence, whether the same toast may reappear, or what obligation
remains after the toast is gone.
Onboarding dismissal is a second grammar, persistence without a stated
scope. The onboarding card offers Open Setup, Not Now, and Dismiss
(`app.js:1087-1091`), yet Not Now and the close control both write the
same `quantum_onb_done` flag and hide the card (`app.js:9376-9377`), and
a stored flag hides it on later loads (`app.js:9370-9372`). Deferral,
dismissal, and completion therefore share one boolean, and no surface
names whether setup remains owed, when the card may reappear, or how the
operator reopens it, so dismissed, deferred, and done share one absence.
Dialog close is a third grammar, a decision boolean wearing dismissal
clothing. The enterprise confirm modal resolves one boolean for the
negative button, the close control, a backdrop click, and cleanup
(`app.js:249-270`), with initial focus on the danger button
(`app.js:260`). Yet no surface names whether closing dismissed only the
dialog or also the underlying proposal, whether it may be presented
again, or what remains open, so dismissed, declined, and cancelled share
one `false` and the operator is blamed for a decision they may only have
postponed.
Auto-removal and re-render form a fourth grammar, disappearance with no
actor at all. Toasts remove themselves after their life and under queue
pressure (`app.js:60-61`), onboarding hides when its stored flag is set
(`app.js:9370-9372`), and the confirm modal hides on every resolution
path (`app.js:261-265`). These are honest signals, but they do not name
the actor, the subject, the persistence, or the residual obligation, so
a dismissed hint, an expired alert, and a resolved subject share one
empty space. `title=` appears 117 times across the checked files with no
declared rule for which dismissal explanation a surface uses.

## 3. The dismissal contract

- **Dismissal must earn its place.** The dismissal surface is presented
  only when it names a real, Backend-published actor, surface, subject,
  thing dismissed, scope, limits, persistence, reappearance rule,
  effect, undo or reopen path, notification, dismissal proof, owner,
  acknowledgement, residual obligation, undo, exit, verifier,
  verification, and consequence, and a manager verdict records why that
  variant, rather than a state word, an error label, or direct
  labelling, carries the meaning. Dismissal never creates a dismissed,
  partially dismissed, accepted, or resolved subject Backend did not
  publish, never substitutes for a heading, caption, or empty state, and
  operational status is never carried by the dismissal alone. Inventing
  the dismissal dialect per section, and calling dismissal, decline,
  rejection, refusal, cancellation, deferral, expiry, and silence the
  same dismissal without declared semantics, are forbidden.
- **One family, named variants, declared semantics.** Dismissal is
  exactly one of: toast dismissal (operator removes a named toast before
  its life ends); banner or inline-alert dismissal (operator removes a
  named persistent notice); onboarding or hint dismissal (operator
  removes guidance, with persistence named); dialog close declared as
  dismissal of the surface only (subject explicitly still open); drawer
  or sheet close declared as dismissal of the surface only; menu,
  popover, or tooltip dismissal (transient surface, no subject
  decision); session dismissal (gone until the named session boundary);
  permanent dismissal (gone until the named reset or reappearance
  condition); partial dismissal (named part dismissed, remainder still
  shown or open); conditional dismissal (dismissal holds only under the
  named condition); repeated dismissal (surface reappeared under its
  rule and was dismissed again); dismissal undone (actor reopens the
  surface, prior dismissal still named); declared not dismissal —
  decline, rejection, refusal, or cancellation (a decision, not a
  surface removal); declared not dismissal — deferral (postponed to a
  named point); or internal handling declared as not dismissal (timer
  expiry, queue eviction, re-render hiding, failure, timeout, or silence
  with no actor decision). Each variant states its actor, surface,
  subject, thing dismissed, scope, limits, persistence, reappearance
  rule, effect, undo or reopen path, notification, proof, owner,
  acknowledgement, residual obligation, undo, exit, and verification in
  the same declaration and is never a second badge, toast, or bare dash
  in dismissal clothing.
- **Dismissal never shrinks silently.** A dismissal of one surface never
  by itself discharges the wider question: every dismissal names what
  was removed, what remains shown or open, and who still owes the
  remainder, a partial dismissal is named partial in words, and a
  downstream acknowledgement never discharges an upstream residual
  obligation early. A dismissal wider than the declared scope, an
  unacknowledged effect, or a thing dismissed outside the published
  persistence is exceeded or still open, named in words, and never
  silently clamped to the matched part.
- **Dismissed, partially dismissed, and not dismissed are three facts.**
  Dismissed names the same actor removing the named surface about the
  named subject inside its scope, limits, and persistence, including
  every downstream consumer the effect reaches; partially dismissed
  names the part removed and the part still shown or open; and not
  dismissed names a surface accepted, declined, rejected, refused,
  cancelled, deferred, expired, auto-removed, or never presented.
  Conditionally dismissed, repeatedly dismissed, dismissal undone,
  dismissal superseded, undetermined, unreported, replaced, and not
  applicable are further distinct facts. Each is named in words and
  never collapsed into one badge, toast, dash, disabled control, or
  error signal. A dismissed thing is never merely hidden, skipped,
  declined by the operator, resolved, or absent, dismissal is never
  inferred from silence, a timeout, or a vanished surface alone, and a
  notified party is never the owner by adjacency.
- **Actor and surface are stated in words, never a silent dismissal.**
  Every surface names its actor, the surface, the subject, the thing
  dismissed, the scope and limits, the persistence, the reappearance
  rule, the effect, the undo or reopen path, the notification, the
  dismissal proof, the owner, the acknowledgement, the residual
  obligation, the verifier, the dismissal time, and what the dismissal
  does not cover beside the control, in FA and EN. Latin technical
  values sit in `<bdi>`; counts, durations, and identifiers are never
  mirrored or reordered. A dismissal that cannot name its actor and
  persistence is not presented as dismissal.
- **Persistence and reappearance are explicit.** View-only, session, and
  permanent dismissal are three different promises and are never
  interchanged: the surface states how long dismissal lasts, what makes
  the surface reappear, and how the operator reopens it deliberately.
  Not Now is deferral with a named return point, never permanent
  dismissal; Dismiss is never silently permanent when the operator was
  offered only a close control; and a stored flag never converts
  deferral or completion into dismissal.
- **Expiry and eviction are not dismissal.** Timer expiry, queue
  eviction, re-render hiding, navigation away, and loss of focus remove
  surfaces without an actor decision and are named as such, never as
  dismissed or acknowledged. An error or action toast that must be seen
  follows the feedback standard and is not auto-dismissed into silence;
  where auto-removal is allowed, the subject remains reachable by a
  named path.
- **Undo and reopen survive dismissal.** Where dismissal has any
  consequence beyond removing a transient surface, an undo or reopen
  path is named before commit, remains reachable by keyboard after
  dismissal, and restores the surface without inventing a decision.
  Focus after dismissal lands on the invoking control or a named
  successor, never on the document body by accident, and the result is
  announced in words.
- **Keyboard, touch, direction, and forced-colors.** Dismissal controls
  are reachable and operable by keyboard, Escape behaviour is declared
  per variant and never silently decides the subject, and touch targets
  keep the 32px floor and 44px preferred size. Visual, DOM, tab, and
  assistive order agree in FA/RTL and EN/LTR, with the close control at
  the declared inline end in both directions. In forced-colors, actor,
  surface, and subject identity and state survive in system colours and
  words; under reduced-motion, removal still happens without moving
  content or implying a decision that did not happen.

## 4. Proposal gate

Every dismissal change is one record naming: the change class (add, re-
variant, re-word, restyle, remove); why a state word, an error label, or
direct labelling cannot carry the meaning as well; the actor, surface,
subject, thing dismissed, scope, limits, persistence, reappearance rule,
effect, undo or reopen path, notification, dismissal proof, owner,
acknowledgement, residual obligation, undo, exit, verification anchor,
and consequence semantics as published by Backend, including what
happens on silence, decline, failure, compromise, loss, expiry,
replacement, partial or conditional dismissal, and escalation and when
the dismissal takes effect; the variant and its control pattern and
dismissed/partially-dismissed/not-dismissed standard; the surfaces and
sections affected; the actor, subject, surface, scope, and call-site
denominator counted on merged `dev` before the change, script-injected
markup included; dismissal wording in FA and EN; truncation, wrap, and
scroll behaviour; direction behaviour in FA/RTL and EN/LTR; the
executing and accepting owners; the single denominator that will move;
and the rollback, which is the exact merge commit to revert. A record
missing any field is returned, not accepted. Repurposing dismissal to
fake a decision, hide a still-open thing, widen the dismissal silently,
shrink the residual obligation silently, or carry state is forbidden. No
data, threshold, or effect is invented here; a still-open claim stays
unbuilt. An assessment without a manager verdict changes nothing and
receives no credit; a pending pull request never moves a tally.

## 5. Dismissal verification, every change

Dismissal is per surface, never per subject in isolation, in FA and EN,
light and dark.
- Every dismissal answer actually takes effect with its declared variant
and semantics: the declared actor, surface, subject, thing dismissed,
scope, limits, persistence, reappearance rule, effect, undo or reopen
path, notification, dismissal proof, owner, acknowledgement, residual
obligation, and verification are present at that call site, verified in
the rendered layout, not assumed from the control name. - The result is
announced with its actor, subject, surface, and scope; dismissed,
partially dismissed, and not dismissed read in words, and empty,
loading, and failed states are named, never an unpresented thing dressed
as dismissed or an expired toast dressed as a decision, a bare dash, a
hidden hint, or a silently swallowed read. - A destructive act on the
dismissal is provably stated before commit with focus on Cancel,
including the downstream residual obligation, and a still-open thing
provably names its standing beside the control. - Visual, DOM, tab, and
assistive order agree in both directions; the value and its words stay
together, dismissal order stays surface to actor to effect, and no
dismissed/open, actor/subject, or scope/elapsed pair is silently
reversed. - At 1440/1024/768/375 and 200% zoom, no actor, surface,
subject, thing dismissed, scope, evidence, consequence, or action is
hidden, clipped, or pushed into page horizontal scroll, and actions keep
the 32/44 floors. - Actor, subject, surface, and scope read from words
beside the dismissal; removing colour and badge styling loses no
information. - Focus survives update and re-render; dismissal controls
are reachable by keyboard with effect announced, Escape and close do not
silently dismiss the subject, a destructive edit confirms with focus on
Cancel, and the dismissal change never strands focus or removes its
value. - In forced-colors, no identity or state signal was secretly
carried by colour or tint; under reduced-motion, dismissal transitions
still without moving content.
A surface that cannot be verified is recorded as unverified with its
owner and next step, never rounded up to a pass. Green CI alone is never
dismissal acceptance, and code reading alone never passes an effect or
wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the denominator counted on merged `dev`, script literals and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the variant, control pattern, and state standard before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared dismissal treatment and the pilot surface in one pull request per task branch, titled with name and role; Frontend #2 adopts in its own sections. Variant, semantics, effect, and parity change together, never the surface now and parity later.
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
  of 62 keys are wired today. Dismissal state and empty text follow the
  same standard; no dismissal word is baked into markup in one language
  only. - **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer shell
  and the agent-detail connection; UI/UX owns text and acceptance; QA
  verifies; Frontend #2 owns drawer connection only in its own sections.
  The dismissal surface inside that drawer follows this process, and
  closing the drawer returns focus to the invoking action. This is a
  decision, not an implementation claim. - **P0 gates.** `entConfirm`
  initial focus on the danger button (`app.js:260`) and the shadowed
  `setBtnLoading` (`app.js:117` versus `1542`) with dead `aria-busy`
  block acceptance in every section until closed with merged evidence.
  No dismissal change waives either gate; a destructive dismissal action
  still confirms with focus on Cancel, and a busy action still announces
  busy. - D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale threshold is invented; D3/D12/Q1 require Backend/QA
  evidence, so no dismissal surface labels a thing dismissed or not
  dismissed from an invented persistence or reappearance comparison, and
  no bulk-dismissal pattern is introduced under D1.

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
dismissal score. The dismissal change names the single denominator it
moves; moving a tally requires merged evidence re-measured on that
denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2 one
family with named variants and semantics only, C3 actor and surface
identity in words, C4 actor, surface, subject, thing dismissed, scope,
persistence, reappearance rule, effect, undo or reopen path,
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
pass; family and semantics, actor and surface identity, actor, surface,
subject, thing dismissed, scope, persistence, reappearance rule, effect,
undo or reopen path, notification, proof, owner, acknowledgement and
named states, direction, and keyboard/touch/RTL/forced-colors are
partial because toast dismissal, onboarding dismissal, dialog close, and
auto-removal read in words while actor, surface, subject, thing
dismissed, scope, persistence, reappearance rule, effect, undo or reopen
path, notification, proof, owner, acknowledgement, and residual
obligation never appear together, with unknown, loading, and failed
collapsed into absences and no forced-colors layer, while both P0 gates
and screenshot evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| DMS1 | Manager verdict adopting this dismissal process | Manager, UI/UX |
| DMS2 | One dismissal family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| DMS3 | Actor, surface, subject, thing dismissed, scope, limits, persistence, reappearance rule, effect, undo or reopen path, notification, proof, owner, acknowledgement, residual obligation, undo, exit, verification, and consequence declared for every variant, FA and EN | Frontend #1, Backend |
| DMS4 | Actor, subject, surface, and scope in words beside the subject, never a silent dismissal or collapsed close label | Frontend #1, QA |
| DMS5 | Unknown, loading, and failed dismissal states named, decision recorded or not | Frontend #2, Backend |
| DMS6 | Direction parity visual/DOM/tab/assistive, surface-to-actor-to-effect order both directions | Frontend #2, UI/UX |
| DMS7 | One control pattern per variant, consequence and exit before commit, focus survival | Frontend #1, QA |
| DMS8 | Dismissal state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| DMS9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| DMS10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be decided
before the next toast, onboarding, dialog, drawer, banner, hint, or
feedback change so variant, actor, surface, subject, thing dismissed,
scope, persistence, reappearance rule, effect, undo or reopen path,
notification, proof, owner, acknowledgement, and residual obligation
apply from the start. It takes its exact place after a fresh manager
verdict; the design-docs index update remains last, after a recount.


