# Reset process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (reset presentation, naming,
reset variants, subject/scope/consequence presentation,
keyboard and touch behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`, `topologies`,
`tunnels`, `cores`, and `benchmark`. This document governs
every reset shown to or run by an operator — an action or
schedule that returns a subject to an earlier or initial
state: reset-to-defaults, usage and counter resets,
restore and rollback, purge to initial state, and clearing.
It changes no surface, implements nothing, waives no gate,
and claims no sign-off. Open pull requests are pending and
receive no credit; only merged `dev` evidence counts.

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
| Reset presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared reset treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Reset identity, subject, eligibility, scope, schedule, preserved data, and effect semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies and does
not own a fix. UI/UX does not implement panel code unless a
manager task explicitly expands scope. Backend publishes what
is reset, what is preserved, when it applies, and what it
does to running work; UI/UX states how that reset is
presented, named, and reached. Neither may invent the other's
half: a reset never states a scope, preserved item, schedule,
or consequence Backend did not publish, and no reset state is
derived from a button colour, a toast, or a browser guess.

## 2. Resets on merged `dev` today

No reset component ships, and reset meaning is rebuilt per
surface under competing names. Across the eleven panel
script, markup, and style files checked, the word `reset`
appears 36 times, while `restart` appears 81, `restore` 29,
`clear` 23, `rollback` 14, `defaults` 11, and `purge` 3, and
`forced-colors` appears nowhere; whether an action discards
settings, zeroes a counter, restores a snapshot, or deletes
services is carried only by adjacency, local labels, and
styling.

Reset to defaults is the fullest dialect, and still local.
The danger button sits beside Apply with no consequence
beside it (`index.html:2668`); what it discards — Auto Pool
on, encryption, compression, and multiplexing off, then a
tunnel restart with connections dropped — is stated only
inside the confirmation (`app.js:6089`), and success and
failure are a toast plus a reload (`app.js:6094-6097`), so
which values were restored, which operator values were
discarded, and whether the restart actually happened are
never named beside the action. Its neighbour Restore
Previous Settings is a different reset in the same breath:
it puts back network settings saved before Optimize ran
(`app.js:6119-6123`), is hidden until an optimize succeeds
(`index.html:2767`), and shares no vocabulary with the
defaults reset beside it.

Usage reset is a second dialect. The per-server volume rule
resets monthly or by hand (`app.js:8667`), its row honestly
says "Resets on" a date or "Reset by hand" with a
counted-since date (`app.js:8706`), and the editor offers
Every month / Only by hand with a reset day
(`index.html:3591-3592`); but the reset action appears only
when used volume or a cut exists (`app.js:8708`), its
confirmation promises used volume back to 0 and cut links
returning now (`app.js:8803`), and the reset day silently
clamps after the 28th (`app.js:8751`), so schedule, scope,
and immediate effect are each stated on a different surface
or not at all. Counter resets are a third, invisible dialect:
a byte-counter drop is treated as a reset that counts
nothing and a climb past the old high-water mark re-seeds
the baseline (`app.js:2672-2681`), and the chart peak
resets and re-seeds from the visible maximum on range
change (`app.js:2776`), with no word to the operator that
the baseline moved.

Restore, purge, clear, and rollback each speak their own
grammar. Backup restore overwrites FRP configs and systemd
units and restarts services, stated in an English-only
confirmation (`app.js:8030`) with an English-only failure
toast (`app.js:8036`). Purge resets a tunnel to initial
state — services removed, units deleted, configs removed,
firewall rules cleared, SSH keypair preserved — again
English-only (`app.js:10766`), with its progress toast shown
before the request is even sent (`app.js:10769-10770`).
Clear means three unrelated things: clear the terminal
screen (`index.html:3462`), clear filters
(`app.js:13407`), and clear DNAT conflicts, which turns a
rescue redirect off until re-enabled (`app.js:10795`).
Rollback is a timed pending state on agents — confirm to
keep or roll back now inside a 120 s window (`mesh.js:104`,
`2028-2037`) — whose banner names the agent and countdown
but never which profile kind or content is pending. Every
destructive reset confirms through the dialog whose initial
focus is the confirm button (`app.js:260`), so the most
destructive actions inherit the P0 focus defect. `title=`
appears 114 times across the checked files, with no declared
rule for which signal a reset uses.

## 3. The reset contract

- **A reset must earn its scope.** A reset is presented
  only when it names a real, Backend-published subject and
  a manager verdict records why that variant, rather than
  an edit, a state word, or direct labelling, carries the
  meaning. A reset never discards, zeroes, restores, or
  deletes anything Backend did not publish, never
  substitutes for a heading, caption, or empty state, and
  operational status is never carried by a reset alone.
  Inventing a reset dialect per section is forbidden.
- **One family, named variants, declared semantics.** A
  reset is exactly one of: defaults (return settings to a
  published default set); usage/counter (zero a published
  counted amount, by hand or on a schedule);
  restore/rollback (return to a published earlier snapshot
  or pending-state reversal); purge (remove a subject back
  to a published initial state); or clear (empty a named
  view, filter, or conflict without discarding the
  subject). Each variant states its subject, what is
  discarded, what is preserved, when it applies, and its
  effect on running work in the same declaration and is
  never a second danger button or toast in reset clothing.
- **Armed, running, and done are three facts.** Armed is
  the reset the operator confirmed or scheduled, running
  is the subject reporting the reset in progress, and done
  is what the subject reports afterwards; each is named in
  words and never collapsed into one toast, spinner, or
  colour. A reset is never shown as done until the subject
  reports it, a scheduled reset names its next run where
  Backend publishes it, and a failed or partial reset keeps
  the failed part named with what was and was not reset.
- **Subject, scope, and consequence are stated in words,
  never a bare label.** Every reset names whose state it
  returns, what is discarded, what is preserved, when it
  applies, and what it does to connections, services, and
  counted amounts in FA and EN beside the action, not only
  inside the confirmation ("reset performance settings to
  defaults: Auto Pool on, encryption off; tunnel restarts,
  connections drop"), and the button only reinforces the
  word. A schedule, clamp, or preserved item is a Backend
  fact and is never decided by the browser or implied by
  colour; `title` alone is never the reset.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable reset state, schedule, or
  result is named in words and never a bare dash, a hidden
  button, a success toast shown before the request, or a
  silently swallowed read; a failed reset names the failure
  and the retry and never leaves a stale state dressed as
  reset. State text follows the single copy system in
  section 7.
- **One control pattern per variant.** Each variant
  declares one pattern — danger action with confirmation,
  pressed-button group for schedule, explicit restore
  action, or timed confirm/rollback — with its keyboard
  model stated once; the same reset is never a danger
  button on one surface and a silent clear on another
  without a verdict recording why. Confirming a reset
  states what is discarded and preserved, when it applies,
  what restarts or drops, and what the rollback is, before
  the operator commits; a destructive reset confirms with
  focus on Cancel.
- **Defaults and absence keep their meaning.** No reset
  scheduled, reset by hand only, not counted, and not
  evaluated are four different facts, each named in words;
  none is encoded only as a hidden section, a missing
  button, or a clamped day. A defaulted schedule is never
  dressed as an operator choice, and widening a reset's
  scope or shortening its schedule states the immediate
  effect before it is saved.
- **Type and colour come from tokens only.** Reset text is
  set from the declared token at or above the 12px floor,
  selected geometry comes from spacing tokens, and literal
  sizes are retired. Armed, running, done, failed, and
  destructive states are never carried by danger colour,
  shadow, dot, or glyph alone; the state reads in words
  and in its pressed or checked state.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree
  in FA/RTL and EN/LTR; technical reset values stay one
  token isolated in `<bdi>` under Q4, subject and unit
  words stay with them, and no mirroring reverses before
  and after, discarded and preserved, or current and next
  reset. Fixed agent order under D4 is never re-sorted by
  a reset.
- **Resets keep their identity and actions.** Each reset
  names its subject in words, its scope, schedule, and
  consequence are stated beside it and never by colour or
  glyph alone, and any action inside or beside a reset is
  a real control keeping the 32px fine-pointer and 44px
  touch floors. No reset option, scope, or exact value is
  reachable only by hover.
- **Size and survival are declared.** A reset wraps with
  its surface without clipping subject, scope, preserved
  items, schedule, consequence, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page
  into horizontal scroll, and a truncating reset is a named
  variant with a keyboard-reachable path to the full scope,
  never an omitted button alone. In forced-colors, reset
  identity and state survive in system colours and words;
  under reduced-motion, reset changes still without moving
  content or implying a completion that did not happen.

## 4. Proposal gate

Every reset change is one record naming: the change class
(add, re-variant, re-word, restyle, remove); why an edit, a
state word, or direct labelling cannot carry the meaning as
well; the reset identity, subject, eligibility, scope,
preserved data, schedule, and effect semantics as published
by Backend, including what happens on failure, refusal, and
rollback and when the reset takes effect; the variant and
its control pattern and armed/running/done rule; the
surfaces and sections affected; the reset and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; reset wording in FA and
EN; truncation, wrap, and scroll behaviour; direction
behaviour in FA/RTL and EN/LTR; the executing and accepting
owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A
record missing any field is returned, not queued.
Repurposing a reset to fake evidence, hide a pending change,
widen scope silently, or carry state is forbidden. No data,
scope, or effect is invented here; an unproven reset stays
unbuilt. A proposal without a manager verdict changes
nothing and receives no credit; a pending pull request
never moves a tally.

## 5. Reset proof, every change

Proof is per surface, never per reset in isolation, in FA
and EN, light and dark.

- Every reset actually takes effect with its declared
  variant and semantics: the declared subject, scope,
  preserved items, schedule, and effect are present at
  that call site, verified in the rendered layout, not
  assumed from the button name.
- The reset is announced with its subject and consequence;
  armed, running, and done read in words, and empty,
  loading, and failed states are named, never a stale
  state, a bare dash, a premature success toast, or a
  silently swallowed read.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together, and
  no before/after or discarded/preserved pair is silently
  reversed.
- At 1440/1024/768/375 and 200% zoom, no subject, scope,
  preserved item, schedule, consequence, or action is
  hidden, clipped, or pushed into page horizontal scroll,
  and actions keep the 32/44 floors.
- Subject identity and state read from words beside the
  reset; removing colour and danger styling loses no
  information.
- Focus survives update and re-render; reset controls are
  reachable by keyboard with consequence announced, a
  destructive reset confirms with focus on Cancel, and a
  reset change never strands focus or removes its value.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under
  reduced-motion, reset transitions still without moving
  content.

A surface that cannot be proven is recorded as unproven
with its owner and next step, never rounded up to a pass.
Green CI alone is never reset acceptance, and code reading
alone never passes an effect or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals
   and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, control pattern, and state rule before
   the verdict, not after.
3. **Implement** — Frontend #1 changes the shared reset
   treatment and the pilot surface in one pull request
   per task branch, titled with name and role; Frontend
   #2 adopts in its own sections. Variant, semantics,
   effect, and parity change together, never the surface
   now and parity later.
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
   are re-taken, never carried over from the old
   behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*`
  keys and exact FA/EN text of #77 are the single source
  for state text. No parallel system, synonymous key, or
  new hardcoded text may be created. Implementation
  wires the same 62 keys, adds `tuNoVitals` with the
  approved #200 text, and removes the 29 dead keys only
  after proof of no consumption, with tests. Frontend #1
  and Frontend #2 execute in their own sections; UI/UX
  owns text and acceptance; QA verifies. Zero of 62 keys
  are wired today. Reset state and empty text follow the
  same rule; no reset or consequence word is baked into
  markup in one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end
  detail drawer; the separate detail page is removed;
  dialog is only for confirmation or a limited form.
  Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and
  acceptance; QA verifies; Frontend #2 owns drawer
  connection only in its own sections. Resets inside that
  drawer follow this process, and closing the drawer
  returns focus to the invoking action. This is a
  decision, not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy`
  block acceptance in every section until closed with
  merged evidence. No reset change waives either gate; a
  destructive reset action still confirms with focus on
  Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented;
  D3/D12/Q1 require Backend/QA evidence, so no reset
  labels a surface fresh, stale, online, or offline from
  an invented comparison, and no bulk-selection reset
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
into one reset score. A reset change names the single
denominator it moves; moving a tally requires merged
evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 subject, scope, and identity in words, C4
resets, transitions, and named states stated, C5 direction
and values honest in FA/RTL and EN/LTR, C6 keyboard,
touch, RTL, and forced-colors, C7 P0 gate closed, C8
screenshot evidence.

| Section | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| dashboard | pass | partial | partial | partial | partial | partial | fail | fail |
| agents | pass | partial | partial | partial | partial | partial | fail | fail |
| topologies | pass | partial | partial | partial | partial | partial | fail | fail |
| tunnels | pass | partial | partial | partial | partial | partial | fail | fail |
| cores | pass | partial | partial | partial | partial | partial | fail | fail |
| benchmark | pass | partial | partial | partial | partial | partial | fail | fail |

Tally: **6 pass / 30 partial / 12 fail of 48**. Ownership
is the only pass; family and semantics, subject and
identity, resets and named states, direction, and
keyboard/touch/RTL/forced-colors are partial because resets
are rebuilt per surface as a defaults danger button whose
consequence lives only in its confirmation, a usage reset
whose schedule and effect live on different surfaces,
invisible counter re-seeds, and English-only restore and
purge confirmations, with unknown, loading, and failed
collapsed into hidden buttons and premature success toasts
and no forced-colors layer, while both P0 gates and
screenshot evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or sign-off
is claimed.

## 10. Queue

| ID | Item | Owner |
| --- | --- | --- |
| RST1 | Manager verdict adopting this reset process | Manager, UI/UX |
| RST2 | One reset family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| RST3 | Subject, scope, preserved data, schedule, and effect declared for every variant, FA and EN | Frontend #1, Backend |
| RST4 | Subject identity, reset, and consequence in words beside the action, never only in confirmation | Frontend #1, QA |
| RST5 | Empty, loading, and failed reset states named; no premature success | Frontend #2, Backend |
| RST6 | Direction parity visual/DOM/tab/assistive, both directions | Frontend #2, UI/UX |
| RST7 | One control pattern per variant, state, focus survival | Frontend #1, QA |
| RST8 | Reset state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| RST9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| RST10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next defaults, usage/counter,
restore/rollback, purge, or clear reset change so variant,
subject, scope, and state apply from the start. It takes its
exact place after a fresh manager verdict; the design-docs
index update remains last, after a recount.
