# Rotation process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (rotation presentation,
naming, variants, old-subject fate and result presentation,
keyboard and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every rotation, replacement, regeneration, and
credential-swap claim shown to or acted on by an operator —
a named subject replaced by a successor under a named rule,
with a named fate for the old subject: metrics and stored
tokens, server certificates, panel passwords and sessions,
and agent credentials. It is distinct from the renewal,
expiry, freshness, session, health, probe, watchdog,
keepalive, observation, measurement, and realtime
processes: those govern extending validity, until when a
subject stays valid, how old a displayed fact is, who is
bound to whom, verdicts, sent traffic, restart action,
periodic signals, who saw a fact, the claim of a number,
and live updates; rotation governs what replaces what, when
the old subject stops working, whether old and new overlap,
which consumers must move, and what the operator is shown
exactly once. A secret beside rotation is never rotation
text. It changes no surface, implements nothing, waives no
gate, and claims no sign-off. Open pull requests are
pending and receive no credit; only merged `dev` evidence
counts.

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
| Rotation presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared rotation treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Rotation identity, subject, successor, trigger, old-subject fate, overlap or cutover, consumers, and consequence semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and
does not own a fix. UI/UX does not implement panel code
unless a manager task explicitly expands scope. Backend
publishes which subject rotates, what succeeds it, what
triggers rotation, when the old subject stops, and which
consumers must move; UI/UX states how that action is
presented, named, and reached. Neither may invent the
other's half: a rotation surface never states rotated,
overlapping, cut over, or failed Backend did not publish,
and no rotation is derived from a browser timer, a toast,
a colour, or a guess that a recent render means a recent
rotation.

## 2. Rotation on merged `dev` today

No rotation component ships, and meaning is rebuilt per
surface under competing words. Across the eleven panel
script, markup, and style files checked, `rotate` appears
27 times and `Rotate` 10, while `rotation`, `Rotation`,
`rotated`, `reissue`, and `forced-colors` are zero, and
most `rotate` occurrences spin a glyph — gauges, chevrons,
theme icons, rings, and spinners. `revoke` appears 29
times and `revoked` 24, `regenerate` 5 and `Regenerate` 9;
whether an action cuts a token over at once, replaces a
stored credential, regenerates a server certificate,
revokes an agent with no successor, or merely turns an
icon is carried by adjacency and local labels, and no
surface names subject, successor, trigger, old-subject
fate, overlap, consumers, and consequence beside the
control that commits it. No grace period is named
anywhere: `grace` occurs only inside "gracefully" for a
soft restart, and `overlap` and `cutover` only for ports,
tooltips, timers, and a forwarding note.

Metrics-token rotation is the most complete grammar and
still local. The card honestly states that the token is
shown once and names the scraper header (`index.html:3319`),
the enabled state honestly says the old one stops working
(`app.js:5473`), and the confirmation honestly names the
immediate cutover and the shown-once successor before the
operator commits (`app.js:5476`) — the honest exception
proving old-subject fate can be stated. Yet the shipped
card is English-only beside translated neighbours
(`index.html:3317-3325`), Generate and Rotate share one
button so first mint and cutover are one control, no
surface names which scrapers must move, when the token was
last rotated, or whether a failed rotation leaves the old
token standing, and the successor lives in a revealed
block with no stated moment when it stops being shown, so
rotated, merely attempted, and shown-and-lost are one card
once the operator navigates away. Disable sits beside
Rotate with no confirmation naming that scrapers stop.

Certificate regeneration is a second grammar, identity
replacement wearing rotation's clothes. Regenerating the
server certificate honestly confirms first and states that
only the server certificate rotates while the CA stays the
same, so browsers keep trusting it (`app.js:8206`), and
reports regenerated and failed as distinct toasts
(`app.js:8210-8212`). But no surface names the new expiry
beside the control, what happens to sessions or clients
holding the old certificate, whether old and new overlap
or cut over at once, or whether regeneration was routine,
precautionary, or recovery from compromise, so a planned
rotation and an emergency replacement are one confirmation
apart with no declared difference, and the result lives
only in a toast.

Stored-credential replacement is a third grammar, swap
without a fate. The GitHub release token honestly states
it is stored on this server and sent only to github.com,
shows only a state badge, and offers Replace and Remove
beside the saved state (`index.html:3199-3223`,
`app.js:4953-4964`), and a saved token is honestly never
shown again. But Replace reveals a fresh input with no
confirmation naming when the old token stops, whether
update checks overlap or cut over, or what a failed save
leaves standing; a failed state read collapses to a bare
dash badge (`app.js:4959`), so unreported, unset, and
unreadable are one dash. Changing the panel password
honestly states that it invalidates all other sessions
(`index.html:3298`) — a cutover named in words — yet no
surface names how many sessions end, whether the current
session survives by rule or by accident, or when the
password was last changed, so a routine change and a
compromise response are one form.

Revocation without a successor is the fourth grammar,
termination that rotation must not impersonate. The agents
hint honestly states that revoked agents can never connect
again (`app.js:642`), enrollment tokens honestly enroll
exactly one agent and are shown once (`app.js:612`), and
revoked reads as a named state beside online and offline.
But no surface names a reissue or rotation path beside a
revoked agent or an expiring unused token, what happens to
tunnels the revoked agent carried, or whether revocation
was compromise, decommission, or mistake, so a subject
ended forever and a subject awaiting its successor are one
red dot, and mint-again silently stands in for rotation.
`title=` appears 114 times across the checked files, with
no declared rule for which fate a rotation surface uses.

## 3. The rotation contract

- **Rotation must earn its claim.** A rotation surface is
  presented only when it names a real, Backend-published
  subject, successor, trigger, old-subject fate, overlap
  or cutover rule, consumers that must move, and
  consequence, and a manager verdict records why that
  variant, rather than a timestamp, a state word, or direct
  labelling, carries the meaning. Rotation never creates a
  rotated, overlapping, cut-over, or failed claim Backend
  did not publish, never substitutes for a heading, caption,
  or empty state, and operational status is never carried
  by rotation alone. Inventing a rotation dialect per
  section, and calling immediate token cutover, certificate
  regeneration, stored-credential replacement, and
  revocation without a successor the same rotation without
  declared semantics, are forbidden.
- **One family, named variants, declared semantics.**
  Rotation is exactly one of: immediate cutover (the old
  subject stops when the successor issues, named before
  commit); overlapping rotation (old and new both valid
  for a named window, with the window's end named);
  regeneration (identity replacement with trust consequence
  and old-subject fate named); stored-credential
  replacement (the stored successor, where it is sent, and
  when the old value stops named); or revocation with
  reissue (the ended subject, its successor path, and what
  the ended subject carried named). Each variant states its
  subject, successor, trigger, old-subject fate, and
  consequence in the same declaration and is never a second
  badge, toast, or bare dash in rotation clothing.
- **Rotated, overlapping, and cut over are three facts.**
  Rotated names a successor issued, overlapping names old
  and new both valid inside a declared window, and cut
  over names the old subject stopped; attempted, failed,
  revoked, disabled, unreported, and not applicable are
  further distinct facts. Each is named in words and never
  collapsed into one badge, toast, or success signal. A
  rotated subject is never the old subject extended by
  silence, a revoked subject is never merely awaiting
  rotation, and a regenerated identity is never a renewal.
- **Subject, fate, and consumers are stated in words, never
  a bare button.** Every surface names its subject and
  successor, the trigger it answers, when the old subject
  stops, which consumers must move and by when, and the
  resulting state or next action, in FA and EN where the
  surface does not already name them ("metrics token
  rotated 2026-12-01 UTC; the previous token stopped at
  once; update every scraper"), and any badge or toast only
  reinforces the word. Trigger, fate, overlap, and expiry
  semantics are Backend facts and are never decided by a
  browser timer, a hardcoded threshold, or colour alone;
  `title` alone is never the reason, and card, table, and
  inspector never disagree about the fate or the result.
  The result of a rotation outlives its toast beside the
  subject, without ever re-showing the secret.
- **Shown once means shown once, stated.** A successor
  shown exactly once states that fact before it is issued,
  stays visible until the operator dismisses it in words,
  and is never written to a toast, a log line, a title, or
  a copied report; losing it names the recovery — rotate
  again, with its cutover consequence — beside the subject.
  A stored successor that is never shown again states where
  it is stored and where it is sent, and no surface implies
  the operator can read it back.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable trigger, last-rotation time,
  or rotation result is named in words and never a bare
  dash, a hidden hint, an empty status, or a silently
  swallowed fetch; a failed rotation names the failure,
  whether the old subject still stands, and the retry, and
  never leaves a failed subject dressed as rotated, and a
  state shown before a fresh read is labelled with its read
  time. State text follows the single copy system in
  section 7.
- **One control pattern per variant.** Each variant
  declares one action pattern — rotate now, regenerate,
  replace, revoke and reissue, disable, or read-only
  declaration — with its keyboard model stated once; first
  mint and rotation are never one unlabelled button, and
  the same fact is never a button in one surface and a
  silent swap in another without a verdict recording why.
  Committing a rotation states whether it applies
  immediately, after an overlap window, or on restart, what
  it interrupts, what happens to the old subject, and what
  the rollback is, before the operator commits; a
  destructive or identity-replacing action beside rotation
  confirms with focus on Cancel.
- **Defaults and absence keep their meaning.** Rotated,
  overlapping, cut over, attempted, failed, revoked,
  disabled, unreported, and not applicable are different
  facts, each named in words; none is encoded only as 0, an
  empty field, a missing row, a bare dash, a dim badge, a
  vanished toast, or a default the browser supplies. A
  changed trigger, window, or lifetime is never applied
  silently: the current rule and the rule that will apply
  are both named before saving, and an empty or invalid
  field is rejected in words, never parsed into off,
  never-rotates, or a default window.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published subject, trigger, old-subject
  fate, and resulting state; remaining overlap is named
  with its clock and never silently replaces the cutover
  moment, a rotation result is never shown without its
  subject and fate, and a secret beside rotation is never
  rotation text. Card, table, map, inspector, and event log
  carry the same fate and result, or name why they differ.
- **Type and colour come from tokens only.** Rotation text
  is set from the declared token at or above the 12px
  floor, selected geometry comes from spacing tokens, and
  literal sizes are retired. Rotated, overlapping, cut-over,
  failed, revoked, and disabled states are never carried by
  accent colour, badge, dot, ring, dimmed row, or glyph
  alone; the state reads in words.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical rotation names and values
  stay one token isolated in `<bdi>` under Q4, subject and
  fate words stay with them, and no mirroring reverses
  rotated and cut over, old and new, revoked and reissued,
  Iran and foreign, or remaining and elapsed. Fixed agent
  order under D4 is never re-sorted by rotation.
- **Rotation keeps its identity and actions.** Each surface
  names its subject in words; trigger, old-subject fate,
  and result are stated beside it and never by colour or
  glyph alone, and any action inside or beside rotation is
  a real control keeping the 32px fine-pointer and 44px
  touch floors. No fate, reason, or result is reachable
  only by hover, `title`, or a toast that has already
  vanished.
- **Size and survival are declared.** Rotation wraps with
  its surface without clipping subject, fate, result,
  consequence, or actions at 1440/1024/768/375 and 200%
  zoom, never pushes the page into horizontal scroll, and
  a truncating history is a named variant with a
  keyboard-reachable path to the full rotation list, never
  an omitted row alone. In forced-colors, rotation identity
  and state survive in system colours and words; under
  reduced-motion, countdown changes still without moving
  content or implying a rotation that did not happen.

## 4. Proposal gate

Every rotation change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
timestamp, a state word, or direct labelling cannot carry
the meaning as well; the rotation identity, subject,
successor, trigger, old-subject fate, overlap or cutover
rule, consumers, and consequence semantics as published by
Backend, including what happens on silence, refusal,
failure, compromise, revocation, and rollback and when the
rotation takes effect; the variant and its control pattern
and rotated/overlapping/cut-over rule; the surfaces and
sections affected; the rotation and call-site denominator
counted on merged `dev` before the change, script-injected
markup included; rotation wording in FA and EN; truncation,
wrap, and scroll behaviour; direction behaviour in FA/RTL
and EN/LTR; the executing and accepting owners; the single
denominator that will move; and the rollback, which is the
exact merge commit to revert. A record missing any field is
returned, not accepted. Repurposing rotation to fake a
successor, hide a failed rotation, widen a window silently,
or carry state is forbidden. No data, threshold, or effect
is invented here; an unproven rotation stays unbuilt. A
proposal without a manager verdict changes nothing and
receives no credit; a pending pull request never moves a
tally.

## 5. Rotation proof, every change

Proof is per surface, never per rotation in isolation, in
FA and EN, light and dark.

- Every rotation actually takes effect with its declared
  variant and semantics: the declared subject, successor,
  trigger, old-subject fate, and resulting state are present
  at that call site, verified in the rendered layout, not
  assumed from the control name.
- The rotation is announced with its subject and result;
  rotated, overlapping, and cut over read in words, and
  empty, loading, and failed states are named, never a
  failed subject dressed as rotated, a bare dash, a hidden
  hint, or a silently swallowed read.
- A shown-once successor is provably shown once, dismissible
  in words, absent from toasts, logs, titles, and copied
  reports, and its loss names the recovery beside the
  subject.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and no
  rotated/cut-over, old/new, or remaining/elapsed pair is
  silently reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, fate,
  result, consequence, or action is hidden, clipped, or
  pushed into page horizontal scroll, and actions keep the
  32/44 floors.
- Subject identity and state read from words beside the
  rotation; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; rotation controls
  are reachable by keyboard with effect announced, a
  destructive or identity-replacing edit confirms with
  focus on Cancel, and a rotation change never strands
  focus or removes its value.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under reduced-motion,
  countdown transitions still without moving content.

A surface that cannot be proven is recorded as unproven
with its owner and next step, never rounded up to a pass.
Green CI alone is never rotation acceptance, and code
reading alone never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals and
   injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, control pattern, and state rule before the
   verdict, not after.
3. **Implement** — Frontend #1 changes the shared rotation
   treatment and the pilot surface in one pull request per
   task branch, titled with name and role; Frontend #2
   adopts in its own sections. Variant, semantics, effect,
   and parity change together, never the surface now and
   parity later.
4. **Verify** — QA re-checks every named surface by
   keyboard, in forced-colors, across collapse widths and
   both directions; the denominator never silently shrinks,
   and a removed dialect needs scripted proof of no
   consumption on the merged tree, including dynamically
   built references, plus tests.
5. **Accept** — UI/UX accepts the visual and keyboard
   result; the manager gives the final verdict and exact
   merge order.
6. **Re-measure** — after the merge wave, affected tallies
   are re-measured on the same denominators; screenshots are
   re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*` keys
  and exact FA/EN text of #77 are the single source for
  state text. No parallel system, synonymous key, or new
  hardcoded text may be created. Implementation wires the
  same 62 keys, adds `tuNoVitals` with the approved #200
  text, and removes the 29 dead keys only after proof of no
  consumption, with tests. Frontend #1 and Frontend #2
  execute in their own sections; UI/UX owns text and
  acceptance; QA verifies. Zero of 62 keys are wired today.
  Rotation state and empty text follow the same rule; no
  rotation or fate word is baked into markup in one
  language only.
- **DD1 — D5 amended.** Agent detail is an inline-end detail
  drawer; the separate detail page is removed; dialog is
  only for confirmation or a limited form. Frontend #1 owns
  both the drawer shell and the agent-detail connection;
  UI/UX owns text and acceptance; QA verifies; Frontend #2
  owns drawer connection only in its own sections. A
  rotation surface inside that drawer follows this process,
  and closing the drawer returns focus to the invoking
  action. This is a decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No rotation change waives either gate; a
  destructive rotation action still confirms with focus on
  Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no rotation surface
  labels a subject rotated, overlapping, or cut over from
  an invented comparison, and no bulk-selection rotation
  pattern is introduced under D1.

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
into one rotation score. A rotation change names the single
denominator it moves; moving a tally requires merged
evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 subject, successor, and identity in words, C4
rotation, old-subject fate, result, and named states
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
is the only pass; family and semantics, successor identity,
old-subject-fate evidence and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because a
metrics token cut over at once with no consumers or
last-rotation time named and its successor shown with no
dismissal rule, regeneration replacing identity without a
new expiry, overlap, or old-subject fate beside the
control, a stored token replaced with no cutover named and
its unreadable state collapsed to a bare dash, and
revocation with no reissue path collapsing into one red
dot, with unknown, loading, and failed collapsed into
dashes and no forced-colors layer, while both P0 gates and
screenshot evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or sign-off
is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| ROT1 | Manager verdict adopting this rotation process | Manager, UI/UX |
| ROT2 | One rotation family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| ROT3 | Subject, successor, trigger, old-subject fate, overlap or cutover, consumers, and consequence declared for every variant, FA and EN | Frontend #1, Backend |
| ROT4 | Subject identity, fate, and result in words beside the subject, never a bare button or vanished toast | Frontend #1, QA |
| ROT5 | Unknown, loading, and failed rotation states named, old subject standing or not | Frontend #2, Backend |
| ROT6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| ROT7 | One control pattern per variant, shown-once handling, focus survival | Frontend #1, QA |
| ROT8 | Rotation state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| ROT9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| ROT10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next token, certificate,
stored-credential, password, or agent-credential rotation
change so variant, subject, trigger, old-subject fate, and
result apply from the start. It takes its exact place after
a fresh manager verdict; the design-docs index update
remains last, after a recount.
