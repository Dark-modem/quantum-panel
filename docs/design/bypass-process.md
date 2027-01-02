# Bypass process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (bypass presentation, naming,
variants, subject and destination identity, acknowledgement,
keyboard and touch behaviour, and visual acceptance). Scope: the six
sections `dashboard`, `agents`, `topologies`, `tunnels`, `cores`, and
`benchmark`. This document governs every bypass relied on by an
operator — a governed path that lets a named operator pass a named
repeated block, step, check, or presentation surface to reach a named
destination without traversing it in full — and proof it was a bypass
rather than navigation, orientation, a landmark, breadcrumb, deep
link, search, skip of internal work, override, waiver, exception,
consent, permission, dismissal, decline, deferral, snooze, reminder,
notification, mandate, default, scheduling, expiry, or silent
steering: the declaring source or rule, operator, subject, block or
step bypassed, destination, reason, basis and evidence, scope and
limits, point or condition, relevance window, version and expiry,
channel, effect of using, ignoring, leaving or opting out, return
path, completion criteria, proof, acknowledgement, residual
obligation, and partial, conditional, repeated, interrupted,
superseded, stale or never-established state. It is distinct from
navigation, orientation, landmark, breadcrumb, walkthrough, tutorial,
guidance, hint, suggestion, recommendation, nudge, onboarding,
wizard, help, decline, dismissal, opt-out, withdrawal, consent,
permission, acknowledgement, notification, reminder, escalation,
remedy, recovery, expiry, scheduling, and deletion: navigation moves
the operator, orientation states where the operator is, a landmark
states region identity, a breadcrumb is one path component, a deep
link arrives at one place, search finds candidates, an override
replaces a published value, a waiver releases an obligation, an
exception exempts a case from a rule, consent grants permission, a
reminder re-presents an existing obligation, a notification delivers
a message, a mandate removes choice, a default pre-selects it,
scheduling creates planned work, and expiry ends a surface by time,
while bypass passes a named block to a named destination without
discharging the underlying obligation, changing the default,
narrowing the available alternatives, or raising the price of
returning — its exact declaring source or rule, operator, subject,
block or step bypassed, destination, return path, alternatives,
basis and uncertainty, scope, point or condition, relevance limit,
channel, effect of using, ignoring, leaving, or opting out,
quantifier (this one, each, both, all, or none), completion
criteria, proof, owner, acknowledgement, residual obligation, exit,
and what it does not cover. A Skip, Jump, Bypass, Help, Guide,
breadcrumb, or hint label with no declaring source, block bypassed,
destination, return path, and cost of leaving it is never by itself
governed bypass, internal work skipped by a poller, translator, or
test is not operator bypass, a preselected option is a default
rather than a bypass, a ranked preferred option is a recommendation,
closing a dialog or pressing Cancel is decline, cancellation, or
dismissal rather than a bypass, a toast timing out is expiry, a
scheduled restart or backup is scheduling, a Waiting label is
pending, silence is never consent or refusal, and a disabled or
absent control is never by itself bypass. Bypass never bypasses
authentication, authorization, confirmation of a destructive act,
validation of a value being committed, or a Backend safety check;
a path that would do so is not a bypass variant and is forbidden
under this process. An operator can use one bypass and choose another
path, receive one on another surface and not its downstream
consumers, and leave optional bypass while an existing obligation
remains fully in force; absence of a bypass statement is never proof
that the block was bypassed, the operator arrived, resolved,
scheduled, or still open unless the source, subject, scope, point,
and denominator are named. Two bypass claims derived from one click,
poll, or push are never independent claims. A private key, token,
recovery code, or secret beside the bypass result is never bypass
text and is never re-shown. It changes no surface, implements
nothing, waives no gate, and claims no sign-off. Open pull requests
are pending and receive no credit; only merged `dev` evidence counts.
Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md), [responsive
layout](responsive-layout-standard.md), [navigation shell](navigation-shell-standard.md), [keyboard and focus audit](keyboard-focus-audit.md),
[component inventory](component-inventory.md), [modal and dialog](modal-dialog-standard.md), [open design decisions](open-design-decisions.md),
and [state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Bypass presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared bypass treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Declaring source or rule, operator, subject, block or step bypassed, destination, return path, alternatives, basis and evidence, confidence and uncertainty, scope, limits, point or condition, relevance window and expiry, channel or surface, effect, use/ignore/leave/opt-out path, completion criteria, notification, proof, owner, acknowledgement, residual obligation, exit, verification, and consequence semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does not own a
fix. UI/UX does not implement panel code unless a manager task
explicitly expands scope. Backend publishes the declaring source or
rule, operator, subject, block or step bypassed, destination, return
path, alternatives, basis and evidence, confidence and uncertainty,
scope, limits, point or condition, relevance window and expiry,
channel or surface, effect, use/ignore/leave/opt-out path,
completion criteria, notification, proof, owner, acknowledgement,
residual obligation, exit, and verification; UI/UX states how that
bypass is presented, named, and reached. Neither may invent the
other's half: the bypass surface never states a block, destination,
return path, urgency, or completion Backend did not publish, and no
bypass is derived from a failed fetch, a timeout, a disabled control,
a raw error string, or a guess that silence means consent, refusal,
or indifference. Credential and server-token bypass semantics stay
with DevOps; Backend publishes the operator-facing bypass fact, and
no bypass of a credential or server-token check is offered at all.

## 2. Bypass on merged `dev` today

No governed bypass family ships, and passing a block is rebuilt per
surface under competing words. Across the panel script, markup, and
style files checked on merged `dev`, `bypass` is two (both network
transport copy, not operator bypass), `skip` 30, `jump` 11,
`override` 20, `waiver` zero, `exception` one, `skip to` zero,
`main content` zero, `landmark` zero, and `forced-colors` zero,
while `aria-label` is 250, `tabindex` 54, `dismiss` 12, `cancel` 117,
and `hint` 509. Whether a path is a bypass, navigation, a deep link,
an internal skip, an override, or mere layout is carried by element
choice and adjacency, and no surface names the declaring source or
rule, operator, subject, block or step bypassed, destination, return
path, alternatives, basis and evidence, confidence and uncertainty,
scope, limits, point, relevance limit, effect of using or ignoring
it, channel, use/ignore/leave/opt-out path, completion criteria,
proof, owner, acknowledgement, residual obligation, and what the
bypass does not cover beside the control.
The application shell is the clearest would-be bypass grammar and
still offers no skip path. A sidebar `<aside>` (`index.html:1497`)
contains a `<nav>` overridden as a vertical tablist labelled Main
navigation (`index.html:1511`), a topbar `<header>`
(`index.html:1533`) and one `<main class="page">`
(`index.html:1582`) follow, but no skip link, bypass block control,
or named destination past the repeated navigation exists, so a
keyboard operator traverses the shell in full on every arrival and
bypass, navigation, and landmark share one unnamed path.
Internal skips form a second grammar, machine bypass and operator
bypass fused. Pollers skip while the tab is hidden (`app.js:8909`,
`8912`), the FA translator skips script, code, and terminal subtrees
(`app.js:1386-1407`), a skipped resource is reported as Skipped
(busy or reserved) (`app.js:1072`, `9255`), and a certificate flow
can set `skipDNS` and send `skip_dns_check` (`app.js:8080-8105`).
Yet no surface names which of these an operator may invoke, what
block is passed, what destination is reached, or what obligation
remains, so internal optimisation, a skipped check, and governed
operator bypass share one skip word — and the DNS-check skip in
particular must never be presented as an operator bypass of a safety
check without Backend semantics and a manager verdict.
Override and jump form a third grammar, replacement and arrival
fused with bypass. An operator public-IP override is labelled
Operator override (unverified) and rendered in `<bdi>`
(`meshtabs.js:67`, `3056`), a manual IP override is offered in mesh
(`mesh.js:47`, `850-851`), and clicking a peer jumps to its table
row (`app.js:2369`) or its agent target (`topology.js:3076-3078`).
Yet no surface names whether the operator passed a block, replaced
a published value, or merely arrived elsewhere, nor the return path
or residual obligation, so bypass, override, and deep-link arrival
share one jump or override label.
Onboarding, dialog close, and toast expiry form a fourth grammar,
leaving and bypass fused. Onboarding offers Open Setup, Not Now,
and Dismiss (`app.js:1087-1091`), and Not Now and closing both write
one `quantum_onb_done` flag (`app.js:9376-9377`) that hides the card
(`9370-9372`); the confirmation dialog resolves one boolean with
initial focus on the danger button (`app.js:249-270`, `260`), and a
toast is removed by Dismiss, its lifetime timer, or queue pressure
(`app.js:52-61`). Yet no surface names whether leaving passes a
named block to a named destination, declines the subject, defers it,
or only removes the surface, so bypass, dismissal, deferral, and
expiry share one close.
`title=` appears 117 times across the checked files with no declared
rule for which bypass explanation a surface uses.

## 3. The bypass contract

- **Bypass must earn its place.** The bypass surface is presented
  only when it names a real, Backend-published declaring source or
  rule, operator, subject, block or step bypassed, destination,
  return path, alternatives, basis and evidence, confidence and
  uncertainty, scope, limits, point or condition, relevance window
  and expiry, channel or surface, effect, use/ignore/leave/opt-out
  path, completion criteria, notification, bypass proof, owner,
  acknowledgement, residual obligation, exit, verifier,
  verification, and consequence, and a manager verdict records why
  that variant, rather than navigation, a landmark, breadcrumb,
  hint, state word, error label, suggestion, recommendation,
  default, scheduling, or direct labelling, carries the meaning.
  Bypass never creates urgency, scarcity, social proof, a block, a
  destination, consent, or a completed bypass Backend did not
  publish, never moves the operator by itself, never changes a
  default or preselects an option, never substitutes for a heading,
  caption, or empty state, and operational status is never carried
  by bypass alone. Inventing the bypass dialect per section, and
  calling navigation, orientation, landmark, breadcrumb, deep link,
  search, internal skip, override, waiver, exception, walkthrough,
  tutorial, guidance, hint, suggestion, recommendation, nudge,
  onboarding, wizard, help, default, mandate, decline, dismissal,
  scheduling, pending, expiry, and silence the same bypass without
  declared semantics, are forbidden. Dark patterns are forbidden:
  confirm-shaming, false urgency or scarcity, invented social
  proof, hidden or unequal alternatives, preselection, obstruction,
  nagging past the relevance limit, and making returning costlier
  than using the bypass.
- **One family, named variants, declared semantics.** Bypass is
  exactly one of: skip-to-content bypass past repeated shell blocks;
  skip-to-section bypass to a named section destination;
  bypass-repeated-block bypass past a named repeated toolbar, table
  header, or card list; step bypass past a named optional wizard or
  onboarding step to a named later step; presentation bypass past a
  named non-essential presentation surface; each with block bypassed,
  destination, and return path named; no-bypass (no block may be
  passed, named in words rather than hiding the path); stale or
  superseded bypass; partial bypass; conditional bypass; repeated
  bypass; opted-out bypass; declared not bypass — navigation,
  orientation, landmark, breadcrumb, deep link, search, internal
  skip, override, waiver, exception, walkthrough, tutorial,
  guidance, hint, suggestion, recommendation, nudge, onboarding,
  wizard, help, ranking, default, mandate, reminder, notification,
  decline, dismissal, or scheduling; or internal handling declared
  as not bypass (pending, hold, timer expiry, queue eviction,
  re-render hiding, failure, timeout, or silence). A bypass that
  would pass authentication, authorization, destructive
  confirmation, commit validation, or a Backend safety check is not
  a variant and is forbidden. Each variant states its declaring
  source or rule, operator, subject, block or step bypassed,
  destination, return path, alternatives, basis and evidence,
  confidence and uncertainty, scope, limits, point or condition,
  expiry, effect of using, ignoring, leaving, or opting out,
  channel, use/ignore/leave/opt-out path, completion criteria,
  notification, proof, owner, acknowledgement, residual obligation,
  exit, and verification in the same declaration and is never a
  second badge, toast, or bare dash in bypass clothing.
- **Bypass never shrinks silently.** Bypass about one subject never
  by itself discharges the wider question: every bypass names which
  block is passed, which destination is reached, which alternatives
  remain open now, what returning costs (nothing, unless Backend
  publishes otherwise), and who still owes any residual obligation,
  partial bypass is named partial in words, and a downstream
  acknowledgement never discharges an upstream residual obligation
  early. Bypass wider than the declared scope, presented past its
  expiry, or naming a destination outside the published limit is
  exceeded or still open, named in words, and never silently
  clamped, extended, or repeated.
- **Bypass, partial bypass, and not a bypass are three facts.**
  Bypass names a named declaring source or rule transparently
  stating block bypassed, destination, and return path for the named
  subject inside its scope, limits, and point, with alternatives
  and returning still available; partial bypass names the part that
  is bypassed and the part explicitly not bypassed or still open;
  and not a bypass names navigation, orientation, a landmark, a
  breadcrumb alone, a deep link, search, an internal skip, an
  override, a waiver, an exception, a walkthrough, tutorial,
  guidance, hint, suggestion, recommendation, nudge, onboarding,
  wizard, help, mandate, default, reminder, notification, decline,
  dismissal, expiry, scheduling, pending, or a thing never
  presented. Conditionally a bypass, repeatedly presented,
  interrupted, resumed, left, opted out, superseded, undetermined,
  unreported, replaced, and not applicable are further distinct
  facts. Each is named in words and never collapsed into one badge,
  toast, dash, disabled control, or error signal. A bypass is never
  merely hidden, preselected, required, resolved, or absent, consent
  or refusal is never inferred from silence, a timeout, or a
  vanished surface alone, and an operator inside a bypass is never
  the owner by adjacency.
- **Source and point are stated in words, never silent bypass.**
  Every surface names its declaring source or rule, operator,
  subject, block or step bypassed, destination, return path,
  alternatives, basis and evidence, confidence and uncertainty,
  scope and limits, the point or condition, the relevance window
  and expiry, the effect of using, ignoring, leaving, or opting
  out, the use/ignore/leave/opt-out path, completion criteria, the
  notification, the bypass proof, the owner, the acknowledgement,
  the residual obligation, the verifier, the presentation time, and
  what the bypass does not cover beside the control, in FA and EN.
  Latin technical values, times, and dates sit in `<bdi>`; counts,
  durations, and identifiers are never mirrored or reordered, and FA
  Jalali and EN Gregorian dates are never interchanged silently.
  Bypass that cannot name its source or rule, block bypassed,
  destination, alternatives, and cost of returning is not presented
  as bypass.
- **Destination, relevance, and opt-out are explicit.** Destination,
  block, evidence, condition, and relevance are different promises
  and are never interchanged: the surface states the subject, block
  bypassed, each destination and why it matters, any basis offered
  and its uncertainty, which alternatives remain, what would
  withdraw the bypass, what using, ignoring, and returning each
  cost, how long it stays valid, what completes arrival, and how
  the operator leaves, defers, or opts out of the class. Returning
  from bypass is costless unless Backend publishes a real
  consequence in words; a stored flag never converts leaving into
  completion or consent; and bypass is never presented as the
  decision itself.
- **Scheduling, pending, and expiry are not bypass.** A scheduled
  restart or backup, a pending or Waiting label, a preselected
  default, timer expiry, queue eviction, re-render hiding,
  navigation away, and loss of focus happen without transparent
  bypass and are named as such, never as a bypass or acknowledged.
  An error or action prompt that must be seen follows the feedback
  standard and is not hidden into silence; where bypass is allowed,
  every alternative remains reachable by a named path of equal
  dignity.
- **Leaving and opting out survive the bypass.** Use, ignore,
  leave, defer, and opt-out paths are named before commit, remain
  reachable by keyboard, and carry equal dignity; none is hidden,
  shamed, or made costlier than using the bypass. Focus after any
  choice lands on the destination or a named successor, never on
  the document body by accident, and the result, including any
  relevance or opt-out state, is announced in words.
- **Destination integrity and non-interference.** Every bypass
  names its destination element or region in words, why it is shown,
  what the operator should notice, and what action, if any, is
  expected; destination identity is stated in words and by
  `aria-current` or `aria-selected` as appropriate, never by colour,
  position, icon, or separator alone, and a spotlight, dimmed
  backdrop, arrow, or coach mark never traps focus outside the
  declared bypass controls, never blocks the underlying task beyond
  the declared modal behaviour, and never activates, edits, submits,
  or deletes a destination on the operator's behalf. A missing,
  hidden, moved, or re-rendered destination or subject pauses or
  ends the bypass in words with a named resume or exit path, never
  silently substitutes an unrelated place or claims the surface was
  bypassed. Back and return restore the named prior position,
  focus, scroll, and selection, or state in words what could not be
  restored.
- **Keyboard, touch, direction, and forced-colors.** Bypass
  controls are reachable and operable by keyboard, are the first
  focusable element where they pass repeated shell blocks, Escape
  behaviour is declared per variant and never silently uses,
  ignores, or decides the subject, and touch targets keep the 32px
  floor and 44px preferred size. Visual, DOM, tab, and assistive
  order agree in FA/RTL and EN/LTR, with the point beside the
  destination identity in both directions and hierarchy separators
  that do not reverse block and destination silently. In
  forced-colors, operator, subject, and destination identity and
  state survive in system colours and words; under reduced-motion,
  bypass still happens without moving content or implying a
  decision that did not happen.

## 4. Proposal gate

Every bypass change is one record naming: the change class (add,
re-variant, re-word, restyle, remove); why navigation, a landmark,
breadcrumb, hint, state word, error label, suggestion,
recommendation, default, scheduling, or direct labelling cannot
carry the meaning as well; the declaring source or rule, operator,
subject, block or step bypassed, destination, return path,
alternatives, basis and evidence, confidence and uncertainty,
scope, limits, point or condition, relevance window and expiry,
effect, channel, use/ignore/leave/opt-out path, completion
criteria, notification, proof, owner, acknowledgement, residual
obligation, exit, verification anchor, and consequence semantics as
published by Backend, including what happens on silence, leaving,
failure, compromise, loss, expiry, replacement, partial or
conditional bypass, interrupted, left, or opted-out bypass, and
escalation and when the bypass takes effect; the variant and its
control pattern and bypass/partial-bypass/not-a-bypass standard; the
surfaces and sections affected; the declaring source or rule,
operator, subject, block, destination, point, scope, and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; bypass wording in FA and EN;
truncation, wrap, and scroll behaviour; direction behaviour in
FA/RTL and EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the exact
merge commit to revert. A record missing any field is returned, not
accepted. Repurposing bypass to fake a decision, hide a still-open
thing, widen the bypass silently, exceed the relevance limit,
preselect an option, shame or obstruct returning, shrink the
residual obligation silently, pass a safety check, or carry state
is forbidden. No data, threshold, point, or effect is invented
here; a still-open claim stays unbuilt. An assessment without a
manager verdict changes nothing and receives no credit; a pending
pull request never moves a tally.

## 5. Bypass verification, every change

Bypass is per subject and point, never per prompt in isolation, in
FA and EN, light and dark.
- Every bypass answer actually takes effect with its declared
  variant and semantics: the declared declaring source or rule,
  operator, subject, block or step bypassed, destination, return
  path, alternatives, basis and evidence, confidence and
  uncertainty, scope, limits, point or condition, relevance window
  and expiry, effect, channel, use/ignore/leave/opt-out path,
  completion criteria, notification, proof, owner, acknowledgement,
  residual obligation, and verification are present at that call
  site, verified in the rendered layout, not assumed from the
  control name.
- The result is announced with its declaring source or rule,
  subject, block bypassed, destination, and point; bypass, partial
  bypass, and not a bypass read in words, and empty, loading, and
  failed states are named, never an unpresented thing dressed as a
  bypass or an expired toast dressed as a bypass, a bare dash, a
  hidden hint, or a silently swallowed read.
- A destructive act on the bypass is provably stated before commit
  with focus on Cancel, including the downstream residual
  obligation, and a still-open thing provably names its standing
  and point beside the control.
- Visual, DOM, tab, and assistive order agree in both directions;
  the value and its words stay together, bypass order stays subject
  to operator to block bypassed to destination, and no bypass/open,
  operator/subject, block/destination, or scope/elapsed pair is
  silently reversed.
- At 1440/1024/768/375 and 200% zoom, no declaring source or rule,
  operator, subject, block bypassed, destination, scope, point,
  evidence, consequence, or action is hidden, clipped, or pushed
  into page horizontal scroll, and actions keep the 32/44 floors.
- Operator, subject, and destination read from words beside the
  bypass; removing colour and badge styling loses no information.
- Focus survives update and re-render; bypass controls are reachable
  by keyboard with effect and point announced, Escape and close do
  not silently complete, ignore, opt out, or decide the subject, a
  destructive edit confirms with focus on Cancel, and the bypass
  change never strands focus or removes its value.
- In forced-colors, no identity or state signal was secretly
  carried by colour or tint; under reduced-motion, bypass
  transitions still without moving content.
A surface that cannot be verified is recorded as unverified with its
owner and next step, never rounded up to a pass. Green CI alone is
never bypass acceptance, and code reading alone never passes an
effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the denominator counted on merged `dev`, script literals and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states the variant, control pattern, and state standard before the verdict, not after.
3. **Implement** — Frontend #1 changes the shared bypass treatment and the pilot surface in one pull request per subject branch, titled with name and role; Frontend #2 adopts in its own sections. Variant, semantics, effect, and parity change together, never the surface now and parity later.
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
  of 62 keys are wired today. Bypass state and empty text follow the
  same standard; no bypass word is baked into markup in one language
  only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is only for
  confirmation or a limited form. Frontend #1 owns both the drawer shell
  and the agent-detail connection; UI/UX owns text and acceptance; QA
  verifies; Frontend #2 owns drawer connection only in its own sections.
  The bypass surface inside that drawer follows this process, and
  closing the drawer returns focus to the invoking action. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm`
  initial focus on the danger button (`app.js:260`) and the shadowed
  `setBtnLoading` (`app.js:117` versus `1542`) with dead `aria-busy`
  block acceptance in every section until closed with merged evidence.
  No bypass change waives either gate; a destructive bypass action
  still confirms with focus on Cancel, and a busy action still announces
  busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no sorting)
  stand. No stale threshold or point is invented; D3/D12/Q1
  require Backend/QA evidence, so no bypass surface labels a thing
  a bypass, urgent, scarce, or socially proven from an invented
  presentation-point comparison, and no bulk-bypass pattern is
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
bypass score. The bypass change names the single denominator it
moves; moving a tally requires merged evidence re-measured on that
denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership named, C2 one
family with named variants and semantics only, C3 operator and
destination identity in words, C4 declaring source or rule,
operator, subject, block or step bypassed, destination, return path,
alternatives, basis and evidence, confidence and uncertainty,
scope, point or condition, relevance window and expiry, effect,
channel, use/ignore/leave/opt-out path, completion criteria,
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
pass; family and semantics, operator and destination identity,
declaring source or rule, operator, subject, block or step bypassed,
destination, return path, alternatives, basis and evidence,
confidence and uncertainty, scope, point or condition, relevance
window and expiry, effect, channel, use/ignore/leave/opt-out path,
completion criteria, notification, proof, owner, acknowledgement and
named states, direction, and keyboard/touch/RTL/forced-colors are
partial because navigation shell and breadcrumb, onboarding, wizard
steps, and hint, dialog close, and toast expiry read in words while
declaring source or rule, operator, subject, block or step bypassed,
destination, return path, alternatives, basis and evidence, scope,
point, relevance limit, effect of returning, channel,
use/ignore/leave/opt-out path, completion criteria, notification,
proof, owner, acknowledgement, and residual obligation never appear
together, with unknown, loading, and failed collapsed into absences
and no forced-colors layer, while both P0 gates and screenshot
evidence fail in every section. Screenshots are **0/108**; no section
acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| BYP1 | Manager verdict adopting this bypass process | Manager, UI/UX |
| BYP2 | One bypass family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| BYP3 | Declaring source or rule, operator, subject, block or step bypassed, destination, return path, alternatives, basis and evidence, confidence and uncertainty, scope, limits, point or condition, relevance window and expiry, channel or surface, effect, use/ignore/leave/opt-out path, completion criteria, notification, proof, owner, acknowledgement, residual obligation, exit, verification, and consequence declared for every variant, FA and EN | Frontend #1, Backend |
| BYP4 | Operator, subject, and destination in words beside the subject, never silent bypass or a collapsed Not Now label | Frontend #1, QA |
| BYP5 | Unknown, loading, and failed bypass states named, decision recorded or not | Frontend #2, Backend |
| BYP6 | Direction parity visual/DOM/tab/assistive, subject-to-operator-to-block-to-destination order both directions | Frontend #2, UI/UX |
| BYP7 | One control pattern per variant, consequence and exit before commit, focus survival | Frontend #1, QA |
| BYP8 | Bypass state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| BYP9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| BYP10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and should be
decided before the next navigation, breadcrumb, landmark,
orientation, walkthrough, tutorial, guidance, hint, suggestion,
recommendation, default, wizard, onboarding, help, autopilot
decision, scheduling, dialog, drawer, toast, banner, or feedback
change so variant, declaring source or rule, operator, subject,
block or step bypassed, destination, return path, alternatives,
basis and evidence, confidence and uncertainty, scope, point or
condition, relevance window and expiry, channel or surface, effect,
use/ignore/leave/opt-out path, completion criteria, notification,
proof, owner, acknowledgement, and residual obligation apply from
the start. It takes its exact place after a fresh manager verdict;
the design-docs index update remains last, after a recount.
