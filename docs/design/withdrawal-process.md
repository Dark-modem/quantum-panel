# Withdrawal process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (withdrawal presentation,
naming, withdrawal variants, grantor/subject/scope/effect/
re-grant/state presentation, keyboard and touch behaviour,
and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every withdrawal of a consent, permission, or standing
grant shown to or performed by an operator or an endpoint
— a named grantor taking back a named permission, with
what stops, when it stops, and how it is granted again:
relocking a locked setup form to withdraw replace consent,
disabling a standing grant (connectivity rescue, external
alert channels, the metrics endpoint, two-factor sign-in),
removing a stored credential's permission, withdrawing
endpoint consent during active measurement, and any future
aggregate withdrawal claim. Withdrawal is the grantor
ending their own permission, never by itself the other
party ending it (revocation), the permission lapsing on
its own (expiry), a refusal before any grant, the act the
permission allowed (acknowledgement), or proof the ending
took effect (receipt). Closing a dialog, dismissing a
toast, reloading the page, and leaving a field empty are
never withdrawal unless a published rule says so. It
changes no surface, implements nothing, waives no gate,
and claims no sign-off. Open pull requests are pending
and receive no credit; only merged `dev` evidence counts.
Bot tokens, webhook secrets, signatures, and other
credentials are never withdrawal text and never appear in
logs, toasts, or copied reports governed here.

Related merged standards: [design standard](design-standard.md),
[accessibility](accessibility-standard.md),
[responsive layout](responsive-layout-standard.md),
[navigation shell](navigation-shell-standard.md),
[keyboard and focus audit](keyboard-focus-audit.md),
[component inventory](component-inventory.md),
[modal and dialog](modal-dialog-standard.md),
[open design decisions](open-design-decisions.md), and
[state copy FA/EN](state-copy-fa-en.md).

## 1. Ownership

| Decision or artefact | Accountable owner | Executes | Verifies |
| --- | --- | --- | --- |
| Withdrawal presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared withdrawal treatment, pilot, drawer shell, agent-detail drawer connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Withdrawal identity, subject, grantor, scope, effect, timing, partial withdrawal, re-grant, eligibility, persistence, and warning-point semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes who withdrew what permission for what subject,
over what scope, what stops and when, whether withdrawal
can be partial, and how the grant is made again; DevOps
owns credential and server-token matters; UI/UX states
how that withdrawal is requested, named, and reached.
Neither may invent the other's half: a withdrawal surface
never states a grantor, effect, timing, or re-grant path
Backend did not publish, and no withdrawn, still-in-force,
or failed state is derived from a browser timer, a
dismissed toast, a reload, or a guess about what the
operator probably intended.

## 2. Withdrawal on merged `dev` today

No withdrawal component ships, and taking a permission
back is rebuilt per surface under competing grammars.
Across the nine panel files checked, `withdraw`,
`withdrawal`, `withdrawn`, `opt-out`, and `unsubscribe`
appear zero times, while `revoke` appears 21 times,
`revoked` 18, `disable` 405, `remove` 269, `delete` 87,
`disconnect` 16, `cancel` 27, `undo` four, `relock` two,
and `unlock` six, and `forced-colors` is zero; whether a
word means relocking a form to take back replace consent,
disabling a standing rescue or alert grant, removing a
stored token, revoking an agent for good, cancelling a
dialog, or undoing a carrier swap is carried by adjacency
and local labels, and no surface names grantor, subject,
scope, what stops, when, and the re-grant path beside the
permission it ends. Withdrawal is distinct from consent,
revocation, and expiry: consent is the permission granted,
withdrawal is its grantor ending it, revocation is the
other party ending it, and expiry is it lapsing alone.

Relock withdrawal is the fullest grammar and still local:
relocking honestly withdraws the replace consent before
anything is applied, with its own named button beside
Apply Setup (Replace) (`app.js:3853-3854`), and the
warnbox honestly names what the consent would have
permitted — a new setup makes a new token and the foreign
servers linked now disconnect (`app.js:3832`). But the
operator is never shown, in words beside the control,
that relocking is withdrawal, what it protects, or that
a reload silently withdraws the same consent without a
word; the withdrawal lives in a boolean, so withdrawn,
never-granted, and merely reloaded are one locked form.

Standing-grant disable is the second grammar, withdrawal
as a toggle: rescue honestly confirms before ending —
"Remove Rescue?" names that the forwarded ports on the
entry server stop working until the normal tunnel is up
(`app.js:1076`, `9321`) — and honestly offers the ending
in words when the direct route works again
(`app.js:1074`). But the metrics endpoint's Disable sits
beside Rotate with no confirmation naming that scrapers
stop, and its result is an English-only toast
(`app.js:5481`); external alerts withdraw by unchecking
Enable alerts and saving (`index.html:3329`), with no word
that unchecking is withdrawal, what happens to queued
alerts, or whether the channel credentials stay stored;
and two-factor disable honestly requires the password and
a code (`app.js:5590`) while naming neither who granted
the standing requirement nor what sign-in loses. A
confirmed removal, a silent toggle, and a credentialed
disable share one grammar with no declared difference.

Stored-credential removal is the third grammar, withdrawal
as deletion: the stored GitHub token honestly shows only
a state badge and never the token again, with Replace and
Remove token beside the stored state (`index.html:3219`,
`app.js:4953-4964`). But Remove names neither when update
checks stop, whether removal can be undone, nor that
re-granting means pasting a fresh token; a failed state
read collapses to a bare dash badge (`app.js:4959`), so
withdrawn, never-granted, and unreadable are one dash,
and removal of the permission and deletion of a record
are one button.

Endpoint-consent withdrawal is the fourth grammar, the
withdrawal that has no surface at all: the benchmark
wizard honestly requires consent from both endpoints with
cleanup acknowledged separately by each
(`index.html:3109`), and names checking endpoint consent
as its own phase before measuring (`app.js:10195`). But
no surface lets either endpoint withdraw that consent
mid-run, names what withdrawal stops, whether partial
samples survive, or which endpoint withdrew; a missing
peer collapses to a bare dash in the cleanup receipts
(`app.js:10217`), so withdrawn, refused, unreported, and
unsupported are one hint. Revocation wears the same
absence from the other side: a revoked agent honestly
can never connect again (`app.js:642`) with a named
FA/EN state (`meshtabs.js:213`), yet no surface names
who ended it or the re-enrolment path, so the grantor's
withdrawal and the other party's revocation are one dim
card. `title=` appears 99 times.

## 3. The withdrawal contract

- **Withdrawal must earn its withdrawal claim.** A
  withdrawal surface is presented only when it names a
  real, Backend-published withdrawal fact for a named
  grantor, subject, and permission and a manager verdict
  records why that variant, rather than a state word, a
  toast alone, or direct labelling, carries the meaning.
  It never creates a grantor, effect, timing, or re-grant
  path Backend did not publish, never substitutes for a
  heading, caption, or empty state, and operational
  status is never carried by withdrawal alone. Inventing
  a withdrawal dialect per section, and calling a relock,
  a disable toggle, and a credential removal the same
  withdrawal without a published meaning, are forbidden.
- **One family, named variants, declared semantics.**
  Withdrawal is exactly one of: relock withdrawal (named
  subject, what the consent permitted, and that nothing
  was applied); standing-grant disable (named subject,
  scope, what stops and when, what stays stored, and the
  re-enable path); stored-credential removal (named
  subject, when the permission stops, and that re-grant
  needs a fresh credential); endpoint-consent withdrawal
  (named subject and both endpoints, what stops mid-run,
  and the fate of partial results); or declared
  non-withdrawal (revocation, expiry, refusal, and
  cancellation named as what they are, never dressed as
  the grantor's withdrawal). Each variant states its
  grantor, subject, scope, effect, timing, and re-grant
  path in the same declaration and is never a second
  toast, badge, toggle, or bare button in withdrawal
  clothing.
- **In force, withdrawal requested, and withdrawn are
  three facts.** In force is the published permission
  still standing, withdrawal requested is the named
  grantor's ending not yet in effect, and withdrawn is
  the published ending with what stopped and when; failed
  withdrawal — the permission still in force — is a
  further distinct fact, each named in words and never
  collapsed into one toast, badge, glyph, or absence. A
  dismissed dialog is never shown as withdrawn, a reload
  is never shown as a deliberate withdrawal, one
  endpoint's withdrawal is never shown as both, a partial
  withdrawal is never shown as total, revocation is never
  shown as withdrawal, expiry is never shown as
  withdrawal, and a stale withdrawal record is never
  shown as fresh.
- **Grantor, effect, timing, and re-grant are stated in
  words, never a bare toggle.** Every withdrawal surface
  names its grantor, subject, scope, what stops, when it
  stops, what stays stored or running, and how the grant
  is made again, in FA and EN where the surface does not
  already name them ("alert consent: withdrawn by the
  operator, queued alerts dropped, channel settings
  kept"), and any badge or dot only reinforces the word.
  Effect, timing, partial-withdrawal, and warning points
  are Backend facts and are never decided by a browser
  timer, markup constant, or hardcoded preference;
  `title` alone is never the withdrawal.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable grantor, effect, timing, or
  withdrawal state is named in words and never a bare
  dash, a bare `?`, a hidden hint, an empty status, or a
  silently swallowed fetch; a failed withdrawal names the
  failure, what was attempted, that the permission is
  still in force, and the retry, and a stale record shown
  before fresh data is never shown as fresh. State text
  follows the single copy system in section 7.
- **One control pattern per variant.** Each variant
  declares one action pattern — relock pair, standing
  toggle with named effect, credential removal with named
  re-grant, or endpoint withdrawal with named fate of
  partial results — with its keyboard model stated once;
  the same withdrawal is never an unnamed glyph on one
  surface and a named pair on another without a verdict
  recording why. Withdrawing states what stops, when,
  what stays, and how the grant returns, before the
  grantor commits; a destructive or irreversible
  withdrawal confirms with focus on Cancel, never on the
  danger button.
- **Defaults and absence keep their meaning.** In force,
  withdrawal requested, withdrawn, failed, refused,
  expired, revoked, never-granted, unavailable, not
  applicable, and unreported are different facts, each
  named in words; none is encoded only as a check, a
  cross, a zero, an empty field, a missing row, or a bare
  dash. A changed scope or timing is never applied
  silently: the typed value and the value that will
  apply, in the same unit, are both named before saving,
  a limit is never silently defaulted, clamped, or
  converted, and emptying a field is rejected in words or
  named as the withdrawal it performs, never read back as
  a browser default.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published grantor, subject, scope,
  effect, and withdrawal state; a converted or truncated
  value is named as transformed beside the published
  spelling and never silently replaces it, withdrawal is
  never shown without its grantor, subject, and scope, a
  count names the population and period it counts over,
  and a credential is never withdrawal text. Card, table,
  list, and copied report carry the same state at the
  same declared meaning, or name why they differ.
- **Type and colour come from tokens only.** Withdrawal
  text is set from the declared token at or above the
  12px floor, selected geometry comes from spacing
  tokens, and literal sizes are retired. In-force,
  requested, withdrawn, failed, and warning states are
  never carried by accent colour, badge, dot, or glyph
  alone; the state reads in words and in its pressed or
  checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree
  in FA/RTL and EN/LTR; technical withdrawal values stay
  one token isolated in `<bdi>` under Q4, subject and
  scope words stay with them, and no mirroring reverses
  in force and withdrawn, withdrawn and revoked, grantor
  and subject, Iran and foreign endpoint, or withdraw and
  re-grant. Fixed agent order under D4 is never re-sorted
  by withdrawal.
- **Withdrawal keeps its identity and actions.** Each
  withdrawal surface names its subject in words; its
  grantor, scope, effect, timing, state, and re-grant
  path are stated beside it and never by colour or glyph
  alone, and any action inside or beside it is a real
  control keeping the 32px fine-pointer and 44px touch
  floors. No withdrawal option, scope, or exact value is
  reachable only by hover or `title`.
- **Size and survival are declared.** Withdrawal wraps
  with its surface without clipping grantor, subject,
  scope, effect, timing, state, re-grant, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page
  into horizontal scroll, and a truncating withdrawal
  surface is a named variant with a keyboard-reachable
  path to the full declaration, never an omitted row
  alone. In forced-colors, withdrawal identity and state
  survive in system colours and words; under
  reduced-motion, withdrawal changes still without moving
  content or implying an ending that did not happen.

## 4. Proposal gate

Every withdrawal change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
state word, a toast alone, or direct labelling cannot
carry the meaning as well; the withdrawal identity,
grantor, subject, scope, effect, timing, partial
withdrawal, re-grant, eligibility, and persistence
semantics as published by Backend, including what happens
on failure, withdrawal mid-action, expiry racing
withdrawal, and rollback and when the withdrawal takes
effect; the variant and its control pattern and
in-force/requested/withdrawn rule; the surfaces and
sections affected; the withdrawal and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; withdrawal wording in FA
and EN; truncation, wrap, and scroll behaviour; direction
behaviour in FA/RTL and EN/LTR; the executing and
accepting owners; the single denominator that will move;
and the rollback, which is the exact merge commit to
revert. A record missing any field is returned, not
measured. Repurposing withdrawal to fake an ending, hide
a permission still in force, widen a scope silently, or
carry state is forbidden. No data, threshold, or effect
is invented here; an unproven withdrawal stays unbuilt. A
proposal without a manager verdict changes nothing and
receives no credit; a pending pull request never moves a
tally.

## 5. Withdrawal proof, every change

Proof is per surface, never per withdrawal in isolation,
in FA and EN, light and dark.

- Every withdrawal surface actually takes effect with its
  declared variant and semantics: the declared grantor,
  subject, scope, effect, timing, state, and re-grant
  path are present at that call site, verified in the
  rendered layout, not assumed from the control name.
- Withdrawal is announced with its subject and scope; in
  force, requested, and withdrawn read in words, a failed
  withdrawal states the permission is still in force, and
  empty, loading, and failed states are named, never a
  stale record, a bare dash, a bare `?`, a hidden hint,
  or a silently swallowed read.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and
  no in-force/withdrawn, withdrawn/revoked,
  grantor/subject, or Iran/foreign endpoint pair is
  silently reversed.
- At 1440/1024/768/375 and 200% zoom, no grantor, subject,
  scope, effect, timing, state, re-grant, or action
  control is hidden, clipped, or pushed into page
  horizontal scroll, and actions keep the 32/44 floors.
- Subject identity and state read from words beside the
  withdrawal; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; withdrawal
  controls are reachable by keyboard with effect
  announced, a destructive withdrawal confirms with focus
  on Cancel, and a withdrawal change never strands focus
  or removes its value.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under
  reduced-motion, withdrawal transitions still without
  moving content.

A surface that cannot be proven is recorded as unproven
with its owner and next step, never rounded up to a pass.
Green CI alone is never withdrawal acceptance, and code
reading alone never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals
   and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, control pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared
   withdrawal treatment and the pilot surface in one pull
   request per task branch, titled with name and role;
   Frontend #2 adopts in its own sections. Variant,
   semantics, effect, and parity change together, never
   the surface now and parity later.
4. **Verify** — QA re-checks every named surface by
   keyboard, in forced-colors, across collapse widths and
   both directions; the denominator never silently
   shrinks, and a removed dialect needs scripted proof of
   no consumption on the merged tree, including
   dynamically built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard
   result; the manager gives the final verdict and exact
   merge order.
6. **Re-measure** — after the merge wave, affected tallies
   are re-measured on the same denominators; screenshots
   are re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*`
  keys and exact FA/EN text of #77 are the single source
  for state text. No parallel system, synonymous key, or
  new hardcoded text may be created. Implementation wires
  the same 62 keys, adds `tuNoVitals` with the approved
  #200 text, and removes the 29 dead keys only after
  proof of no consumption, with tests. Frontend #1 and
  Frontend #2 execute in their own sections; UI/UX owns
  text and acceptance; QA verifies. Zero of 62 keys are
  wired today. Withdrawal state and empty text follow
  the same rule; no withdrawal or scope word is baked
  into markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end
  detail drawer; the separate detail page is removed;
  dialog is only for confirmation or a totaled form.
  Frontend #1 owns both the drawer shell and the
  agent-detail drawer connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Withdrawal inside
  that drawer follows this process, and closing the
  drawer returns focus to the invoking action. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No withdrawal change waives either gate; a
  destructive withdrawal still confirms with focus on
  Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no withdrawal
  labels a surface in force, requested, or withdrawn
  from an invented comparison, and no bulk-selection
  withdrawal pattern is introduced under D1.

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

Unlike denominators are never added, averaged, or turned
into one withdrawal score. A withdrawal change names the
single denominator it moves; moving a tally requires
merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 grantor, subject, and identity in words, C4
withdrawal effect, timing, re-grant, and named states
stated, C5 direction and values honest in FA/RTL and
EN/LTR, C6 keyboard, touch, RTL, and forced-colors, C7 P0
gate closed, C8 screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership
is the only pass; family and semantics, grantor and
identity, withdrawal effect/timing/re-grant and named
states, direction, and keyboard/touch/RTL/forced-colors
are partial because one meaning carries relock withdrawal
that lives in an unnamed lock boolean, standing-grant
disable split between a confirmed rescue removal and a
silent metrics toggle, stored-credential removal behind a
bare dash, and endpoint consent with no mid-run withdrawal
surface at all, with unknown, loading, and failed
collapsed into dashes and swallowed reads and no
forced-colors layer, while both P0 gates and screenshot
evidence fail in every section. Screenshots are **0/108**;
no section acceptance, compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| WDR1 | Manager verdict adopting this withdrawal process | Manager, UI/UX |
| WDR2 | One withdrawal family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| WDR3 | Grantor, subject, scope, effect, timing, partial withdrawal, re-grant, eligibility, and persistence declared for every variant, FA and EN | Frontend #1, Backend |
| WDR4 | Subject identity, grantor, scope, effect, timing, state, and re-grant in words, never a bare token, glyph, dash, or `?` | Frontend #1, QA |
| WDR5 | Unknown, loading, and failed withdrawal states named, still-in-force stated | Frontend #2, Backend |
| WDR6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| WDR7 | One control pattern per variant, state, focus survival | Frontend #1, QA |
| WDR8 | Withdrawal state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| WDR9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| WDR10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next relock-withdrawal,
standing-grant disable, stored-credential removal,
endpoint-consent withdrawal, or declared non-withdrawal
change so variant, grantor, subject, scope, effect,
timing, and re-grant apply from the start. It takes its
exact place after a fresh manager verdict; the design-docs
index update remains last, after a recount.
