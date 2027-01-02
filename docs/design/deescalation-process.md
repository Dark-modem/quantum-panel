# De-escalation process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (de-escalation
presentation, naming, variants, current and returning
owner identity, acknowledgement, keyboard and touch
behaviour, and visual acceptance).
Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`.
This document governs every de-escalation relied on by an
operator — the declared return of a named subject, harm,
failure, or remedy from its current higher tier and owner
to a named returning tier and owner when a named clearing
condition is met: the original trigger and harm, the
clearing condition and stability window, the current and
returning tier and owner, the acknowledgement, the return
proof, the residual harm, the relapse and re-escalation
path, and what happens when return is refused or the harm
recurs: severity de-escalation, owner de-escalation, time
de-escalation, and remedy-complete or manual
de-escalation.
It is distinct from escalation, remedy, accountability,
delegation, authority, permission, consent, agreement,
attestation, certification, notification, and error
recovery: escalation governs the move up, remedy what the
harmed subject or party gets, accountability who must
answer, delegation the transfer of exercise, authority
the right itself, notification that someone was told, and
error recovery how a surface returns from a failed read
or act, while de-escalation governs the move back — its
exact original trigger and harm, subject, clearing
condition and quantifier (this one, each, both, all, or
none), stability window and clock, current and returning
tier and owner, acknowledgement, return evidence, scope
and limits, residual harm, relapse, re-escalation,
refusal, expiry, and what it does not cover. A subject
can be cleared yet unreturned, returned yet unacknowledged,
and de-escalated for one harm while still escalated for
another; lowering severity is never by itself a return,
sending a notification is never by itself de-escalation,
a successful retry is never by itself closure, and
absence of a de-escalation statement is never proof that
none is owed unless the subject and harm denominator is
named. Two de-escalations derived from one toast, cache,
or push are never independent de-escalations. A private
key, token, or secret beside the de-escalation result is
never de-escalation text and is never re-shown. It
changes no surface, implements nothing, waives no gate,
and claims no sign-off. Open pull requests are pending
and receive no credit; only merged `dev` evidence counts.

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
| De-escalation presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared de-escalation treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Original trigger and harm, subject, clearing condition, stability window, current and returning tier and owner, acknowledgement, return evidence, scope, limits, residual harm, relapse, re-escalation, refusal, expiry, verification, and consequence semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies
and does not own a fix. UI/UX does not implement panel
code unless a manager task explicitly expands scope.
Backend publishes the original trigger and harm, subject,
clearing condition, stability window, current and
returning tier and owner, acknowledgement, return
evidence, scope, limits, residual harm, relapse,
re-escalation, refusal, expiry, and verification; UI/UX
states how that de-escalation is presented, named, and
reached. Neither may invent the other's half: the
de-escalation surface never states cleared, returned,
undetermined, or selected Backend did not publish, and no
de-escalation is derived from a green badge, a vanished
toast, a missing row, a primary button, an enabled
control, or a guess that available, reachable, or relaying
means the returning owner accepted the subject back.

## 2. De-escalation on merged `dev` today

No de-escalation component ships, and what happens when
a failure that outgrew its first owner clears is rebuilt
per surface under competing words. Across the twelve
panel script, markup, and style files checked on merged
`dev`, `deescalat` and `de-escalat` and `escalat` each
appear zero times, while `rollback` appears 31, `retry`
112, `restore` 79, `repair` 29, `undo` 15, and
`forced-colors` zero; whether the word is a version
rolled back after a failed start, a profile kept against
its rollback timer, a repair applied to a bottleneck, a
backup restored over live config, or a removal undone in
time is carried by adjacency and local labels, and no
surface names the original trigger and harm, the subject,
the clearing condition, the stability window, the current
and returning tier and owner, the acknowledgement, the
return evidence, the residual harm, the relapse path, and
what the de-escalation does not cover beside the control
it stands over.

Severity de-escalation is the fullest grammar and still
local. The peer that needs synchronisation honestly
carries a warn badge and the words "mesh unverified"
beside it (`app.js:1501-1502`, `3735-3736`), the update
review honestly states the previous binary is kept for
rollback and restored if the new panel does not start
(`app.js:5298-5299`), and a rolled-back panel honestly
says which version did not start and to see the Logs tab
before trying again (`app.js:5086-5090`). Yet no surface
names what clearing condition removes the warning, how
long it must stay clear, who takes the subject back, or
what residual harm remains, so cleared, merely quieter,
returned, and unreported share one badge grammar and
absence of warning is read as closure.

Owner de-escalation is a second grammar, a return named
only in prose. The mesh profile honestly arms the agent's
automatic 120 s rollback and asks for confirmation in the
banner to keep it (`mesh.js:104-107`), carries the timer
in the push toast (`mesh.js:1566-1568`), and offers
Confirm (keep) and Rollback now beside the countdown
(`mesh.js:2028-2042`); credential surfaces honestly name
an 825-day issuing authority (`app.js:726`) and a
read-only contents scope in `<bdi>` (`index.html:3215`).
Yet no surface names who owns the subject while the timer
runs, who owns it after Confirm, whether silence is
return or refusal, or how the return is proved, and
permission failures collapse 403, 404, and rate-limit
into one "Permission insufficient" (`app.js:4947`), so
returned, merely kept, refused, and unreported share one
banner and expiry is read as handback.

Time de-escalation is a third grammar, a window with no
returning owner. Quick Repair honestly names what it does
before commit and lists what was applied when the backend
returns it (`app.js:8838-8841`, `8855-8860`), the
reverse-path diagnosis honestly separates Show plan from
Apply fix with before and after verdicts
(`app.js:8492-8516`), and backup restore honestly states
before commit that it overwrites existing configs and
restarts services (`app.js:8030-8036`). Yet no surface
names how long an after-verdict must hold before the
subject returns, who receives it, what acknowledgement
closes the clock, or what relapse reopens it, beyond a
raw error toast (`app.js:8861-8863`), so de-escalated,
merely improved, partially repaired, and unreported share
one primary button and improvement is read as return.

Remedy-complete and manual de-escalation is a fourth
grammar, another attempt read as closure. Error states
honestly offer a real Retry control that re-runs the
loader that rendered them (`app.js:106-113`, `132-158`),
feed failures honestly keep a Retry beside the named
failure (`app.js:13356`, `13713`, `14371-14376`), and peer
removal honestly arms for five seconds with an Undo inside
the card (`app.js:1574-1593`). Yet no surface names what
proof completes the remedy, who may de-escalate manually,
what the returning owner receives, or how relapse
re-escalates when the harm recurs, so closed, merely
retried, undone in time, and never offered share one
secondary button and trying again is read as closure.
`title=` appears 115 times across the checked files, with
no declared rule for which de-escalation explanation a
surface uses.

## 3. The de-escalation contract

- **De-escalation must earn its place.** The
  de-escalation surface is presented only when it names a
  real, Backend-published original trigger and harm,
  subject, clearing condition, stability window, current
  and returning tier and owner, acknowledgement, return
  evidence, scope, limits, residual harm, relapse,
  re-escalation, refusal, expiry, verifier, verification,
  and consequence, and a manager verdict records why that
  variant, rather than a state word, a severity label, or
  direct labelling, carries the meaning. De-escalation
  never creates a cleared, returned, undetermined, or
  admitted de-escalation Backend did not publish, never
  substitutes for a heading, caption, or empty state, and
  operational status is never carried by the de-escalation
  alone. Inventing the de-escalation dialect per section,
  and calling severity, owner, time, and remedy-complete
  de-escalation the same de-escalation without declared
  semantics, are forbidden.
- **One family, named variants, declared semantics.**
  De-escalation is exactly one of: severity de-escalation
  (named clearing condition, from-tier, to-tier,
  acknowledgement); owner de-escalation (named current
  owner, returning owner, return proof, silence rule);
  time de-escalation (named stability window and clock,
  returning owner, acknowledgement that closes the
  clock); remedy-complete or manual de-escalation (named
  completed remedy or manual actor, returning owner, what
  the returning owner receives); re-escalation (named
  relapse condition, returning-to-higher owner, proof); or
  internal handling declared as not de-escalation (a
  quieter toast, a retry, or a severity recolour with no
  handback). Each variant states its original trigger and
  harm, subject, clearing condition, stability window,
  current and returning tier and owner, acknowledgement,
  return evidence, scope, limits, residual harm, relapse,
  re-escalation, refusal, expiry, and verification in the
  same declaration and is never a second badge, toast, or
  bare dash in de-escalation clothing.
- **De-escalation never shrinks silently.** Lowering
  severity, notifying, retrying, or letting a timer expire
  never by itself discharges the handback: every
  de-escalation names what returns, what stays with the
  current owner, and who still owes the remainder, a
  partial de-escalation is named partial in words, and a
  downstream acknowledgement never discharges an upstream
  residual harm early. A de-escalation wider than the
  clearing condition, an unaccepted return, or a subject
  outside the named scope is exceeded or still escalated,
  named in words, and never silently clamped to the
  cleared part.
- **Cleared, returned or expired, and never escalated are
  three facts.** Cleared names a subject whose named
  clearing condition held for its stability window inside
  its scope and limits, returned or expired names a
  de-escalation the returning owner accepted or that no
  longer stands, including every downstream subject the
  residual harm reaches, and never escalated names a harm
  no escalation has established; clearing soon, unverified,
  mismatched, conditionally cleared, undetermined,
  unreported, relapsed, and not applicable are further
  distinct facts. Each is named in words and never
  collapsed into one badge, toast, dash, disabled control,
  or success signal. A cleared subject is never merely
  present, running, enrolled, relaying, enabled, or newer,
  a returned subject is never promised from absence alone,
  and a notified party is never returned-to by adjacency.
- **Current and returning owner are stated in words, never
  a silent de-escalation.** Every surface names its
  original trigger and harm, the subject, the clearing
  condition and stability window, the current tier and
  owner, the returning tier and owner, the acknowledgement,
  the return evidence, the scope and limits, the residual
  harm, the relapse path, the verifier, the de-escalation
  time, the expiry, the verification, the re-escalation
  owner, and who owns the subject while acknowledgement is
  pending, in FA and EN where the surface does not already
  name them ("this subject returns from this owner to the
  named returning owner when this condition holds for this
  window; silence is named beside it", "de-escalation for
  these findings; residual harm and relapse named beside
  it"), and any badge or toast only reinforces the word.
  Trigger, harm, subject, clearing condition, stability
  window, tier, owner, acknowledgement, return evidence,
  and relapse are Backend facts and are never decided by a
  browser timer, a severity comparison, a cached fetch, or
  colour alone; `title` alone is never the criteria, and
  card, table, and inspector never disagree about the
  current owner, returning owner, or result. Acting on
  behalf is disclosed beside the act, never dressed as the
  returning owner's own act, and the result outlives its
  toast beside the subject, without ever re-showing a
  secret.
- **Consequence is stated before commit.** Acting on the
  de-escalation where acting on the result disconnects,
  retires, excludes, overwrites, or strands consumers — a
  returned agent, a subject handed back to an owner who
  cannot act, a peer left holding residual harm — states
  that fate, what survives downstream, when the current
  owner stops, what further de-escalation or re-escalation
  exists, and what cannot be returned before the operator
  commits, confirms with focus on Cancel where the act is
  destructive, and never hides fate behind a generic
  confirm; a subject that merely remains escalated states
  its standing with the same prominence, and no surface
  lets the operator discover loss of de-escalation from a
  disconnection.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable harm, clearing condition,
  owner, evidence link, or de-escalation result is named
  in words and never a bare dash, a hidden hint, an empty
  status, or a silently swallowed fetch; a failed
  de-escalation names the failure, whether the current
  owner and its downstream subjects still stand and what
  residual harm remains, and the retry or re-escalation,
  and never leaves a standing subject dressed as returned,
  and a state shown before a fresh read is labelled with
  its read time. State text follows the single copy system
  in section 7.
- **One control pattern per variant.** Each variant
  declares one action pattern — review de-escalation,
  return or decline return, acknowledge return, or
  read-only declaration — with its keyboard model stated
  once; destructive and coexisting acts are never one
  unlabelled button, and the same fact is never a button
  in one surface and a silent switch in another without a
  verdict recording why. Acting on the de-escalation
  states whether it applies immediately or on restart,
  what it interrupts, what survives, and what the
  re-escalation is or that none exists, before the
  operator commits.
- **Defaults and absence keep their meaning.** Cleared,
  returned, never escalated, conditionally cleared,
  undetermined, exceeded, expired, unreported, relapsed,
  and not applicable are different facts, each named in
  words; none is encoded only as 0, an empty field, a
  missing row, a bare dash, a greyed card, a vanished
  toast, or a default the browser supplies. A changed
  current owner, returning owner, scope, or verification
  is never changed silently: the current owner and scope
  and the owner and scope that will apply are both named
  before saving, and an empty or invalid field is rejected
  in words, never parsed into no subject, never-escalated,
  or a default lifetime.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published original trigger and harm,
  subject, clearing condition, stability window, current
  and returning tier and owner, and resulting state;
  remaining stability time is named with its clock and
  never silently replaces the window, the de-escalation
  result is never shown without its harm, subject, current
  owner, and returning owner, and a secret beside the
  de-escalation result is never de-escalation text. Card,
  table, map, inspector, and event log carry the same harm,
  subject, current owner, returning owner, and result, or
  name why they differ.
- **Type and colour come from tokens only.** De-escalation
  text is set from the declared token at or above the 12px
  floor, selected geometry comes from spacing tokens, and
  literal sizes are retired. Cleared, returned, never
  escalated, undetermined, exceeded, relapsed, and expired
  states are never carried by accent colour, badge, dot,
  ring, greyed row, or glyph alone; the state reads in
  words.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical owner names and values stay
  one token isolated in `<bdi>` under Q4, owner words stay
  with them, de-escalation order reads current to returning
  in both directions, and no mirroring reverses cleared and
  returned, current and returning owner, upstream and
  downstream, Iran and foreign, or remaining and elapsed.
  Fixed agent order under D4 is never re-sorted by
  de-escalation.
- **De-escalation keeps its identity and actions.** Each
  surface names its current and returning owner in words;
  de-escalation, fate, and result are stated beside them
  and never by colour or glyph alone, and any action inside
  or beside the de-escalation result is a real control
  keeping the 32px fine-pointer and 44px touch floors. No
  criteria, reason, or result is reachable only by hover,
  `title`, or a toast that has already vanished.
- **Size and survival are declared.** The de-escalation
  result wraps with its surface without clipping harm,
  subject, current owner, returning owner, evidence,
  stability window, consequence, or actions at
  1440/1024/768/375 and 200% zoom, never pushes the page
  into horizontal scroll, and a truncating history is a
  named variant with a keyboard-reachable path to the full
  de-escalation list, never an omitted row alone. In
  forced-colors, current and returning owner identity and
  state survive in system colours and words; under
  reduced-motion, state changes still without moving
  content or implying a pass that did not happen.

## 4. Proposal gate

Every de-escalation change is one record naming: the
change class (add, re-variant, re-word, restyle, remove);
why a state word, a severity label, or direct labelling
cannot carry the meaning as well; the original trigger and
harm, subject, clearing condition, stability window,
current and returning tier and owner identity,
acknowledgement, return evidence, scope, limits, residual
harm, relapse, re-escalation, refusal, expiry, verification
anchor, and consequence semantics as published by Backend,
including what happens on silence, refusal, failure,
compromise, expiry, relapse, and re-escalation and when
the de-escalation takes effect; the variant and its control
pattern and cleared/returned-or-expired/never-escalated
standard; the surfaces and sections affected; the harm,
subject, current owner, returning owner, and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; de-escalation wording in
FA and EN; truncation, wrap, and scroll behaviour;
direction behaviour in FA/RTL and EN/LTR; the executing
and accepting owners; the single denominator that will
move; and the rollback, which is the exact merge commit to
revert. A record missing any field is returned, not
accepted. Repurposing the de-escalation to fake a pass,
hide a still-escalated subject, widen the de-escalation
silently, shrink the residual harm silently, or carry state
is forbidden. No data, threshold, or effect is invented
here; a still-escalated claim stays unbuilt. An assessment
without a manager verdict changes nothing and receives no
credit; a pending pull request never moves a tally.

## 5. De-escalation verification, every change

De-escalation is per surface, never per subject in
isolation, in FA and EN, light and dark.

- Every de-escalation answer actually takes effect with
  its declared variant and semantics: the declared original
  trigger and harm, subject, clearing condition, stability
  window, current and returning tier and owner,
  acknowledgement, return evidence, scope, limits, residual
  harm, relapse, and verification are present at that call
  site, verified in the rendered layout, not assumed from
  the control name.
- The result is announced with its harm, subject, current
  owner, returning owner, and stability window; cleared,
  returned or expired, and never escalated read in words,
  and empty, loading, and failed states are named, never a
  standing subject dressed as returned, a bare dash, a
  hidden hint, or a silently swallowed read.
- A destructive act on the de-escalation is provably stated
  before commit with focus on Cancel, including the
  downstream residual harm, and a still-escalated subject
  provably names its standing beside the control.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together,
  de-escalation order stays current to returning, and no
  cleared/returned, current/returning-owner, or
  remaining/elapsed pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no harm, subject,
  current owner, returning owner, evidence, stability
  window, consequence, or action is hidden, clipped, or
  pushed into page horizontal scroll, and actions keep the
  32/44 floors.
- Harm, subject, current owner, returning owner, and
  stability window read from words beside the
  de-escalation; removing colour and badge styling loses no
  information.
- Focus survives update and re-render; de-escalation
  controls are reachable by keyboard with effect announced,
  a destructive edit confirms with focus on Cancel, and the
  de-escalation change never strands focus or removes its
  value.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under reduced-motion,
  de-escalation transitions still without moving content.

A surface that cannot be verified is recorded as
unverified with its owner and next step, never rounded up
to a pass. Green CI alone is never de-escalation
acceptance, and code reading alone never passes an effect
or wording item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals
   and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, control pattern, and state standard before
   the verdict, not after.
3. **Implement** — Frontend #1 changes the shared
   de-escalation treatment and the pilot surface in one pull
   request per task branch, titled with name and role;
   Frontend #2 adopts in its own sections. Variant,
   semantics, effect, and parity change together, never the
   surface now and parity later.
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
   are re-measured on the same denominators; screenshots
   are re-taken, never carried over from the old behaviour.

## 7. Standing verdicts this process must enforce

- **SC9 — one copy system.** The 62 approved `state.*`
  keys and exact FA/EN text of #77 are the single source
  for state text. No parallel system, synonymous key, or
  new hardcoded text may be created. Implementation wires
  the same 62 keys, adds `tuNoVitals` with the approved
  #200 text, and removes the 29 dead keys only after proof
  of no consumption, with tests. Frontend #1 and Frontend
  #2 execute in their own sections; UI/UX owns text and
  acceptance; QA verifies. Zero of 62 keys are wired today.
  De-escalation state and empty text follow the same
  standard; no de-escalation word is baked into markup in
  one language only.
- **DD1 — D5 amended.** Agent detail is an inline-end
  detail drawer; the separate detail page is removed;
  dialog is only for confirmation or a limited form.
  Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and acceptance;
  QA verifies; Frontend #2 owns drawer connection only in
  its own sections. The de-escalation surface inside that
  drawer follows this process, and closing the drawer
  returns focus to the invoking action. This is a decision,
  not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No de-escalation change waives either gate; a
  destructive de-escalation action still confirms with focus
  on Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no de-escalation surface
  labels a subject cleared or not cleared from an invented
  comparison, and no bulk-de-escalation pattern is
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

Unlike denominators are never added, averaged, or turned
into one de-escalation score. The de-escalation change
names the single denominator it moves; moving a tally
requires merged evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 current and returning owner identity in words, C4
harm, clearing condition, stability window, acknowledgement,
return evidence, residual harm, relapse, and named states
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

Tally: **6 pass / 30 partial / 12 fail of 48**.
Ownership is the only pass; family and semantics, current
and returning owner identity, harm, clearing condition,
stability window, acknowledgement, return evidence and
named states, direction, and keyboard/touch/RTL/
forced-colors are partial because warn badges, rollback
timers, repair plans and applied steps, restore overwrite
warnings, retry controls, and undo windows read in words
while original trigger and harm, clearing condition,
stability window, current and returning tier and owner,
acknowledgement, return proof, residual harm, and relapse
never appear, with unknown, loading, and failed collapsed
into absences and no forced-colors layer, while both P0
gates and screenshot evidence fail in every section.
Screenshots are **0/108**; no section acceptance,
compliance, or sign-off is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| DSE1 | Manager verdict adopting this de-escalation process | Manager, UI/UX |
| DSE2 | One de-escalation family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| DSE3 | Original trigger and harm, subject, clearing condition, stability window, current and returning tier and owner, acknowledgement, return evidence, scope, limits, residual harm, relapse, re-escalation, refusal, expiry, verification, and consequence declared for every variant, FA and EN | Frontend #1, Backend |
| DSE4 | Harm, subject, current owner, returning owner, clearing condition, stability window, acknowledgement, and return evidence in words beside the subject, never a silent de-escalation or vanished toast | Frontend #1, QA |
| DSE5 | Unknown, loading, and failed de-escalation states named, subject and downstream standing or not | Frontend #2, Backend |
| DSE6 | Direction parity visual/DOM/tab/assistive, current-to-returning order both directions | Frontend #2, UI/UX |
| DSE7 | One control pattern per variant, consequence and relapse before commit, focus survival | Frontend #1, QA |
| DSE8 | De-escalation state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| DSE9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| DSE10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next severity, owner, time,
remedy-complete, or manual de-escalation change so variant,
original trigger and harm, subject, clearing condition,
stability window, current and returning tier and owner,
acknowledgement, return evidence, residual harm, and
relapse apply from the start. It takes its exact place
after a fresh manager verdict; the design-docs index update
remains last, after a recount.
