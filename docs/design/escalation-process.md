# Escalation process — Quantum Panel

Owner: Quantum UI Lead — UI/UX (escalation presentation,
naming, variants, current and next owner identity,
acknowledgement, keyboard and touch behaviour, and
visual acceptance).
Scope: the six sections `dashboard`, `agents`,
`topologies`, `tunnels`, `cores`, and `benchmark`.
This document governs every escalation relied on by an
operator — the declared move of a named subject, harm,
failure, or remedy from its current tier and owner to a
named next tier and owner when a named condition is met:
the trigger, the current tier and owner, the next tier
and owner, the threshold or deadline, the acknowledgement,
the handoff proof, the de-escalation path, and what
happens when the last tier is exhausted: severity
escalation, owner escalation, time escalation, and
remedy-failure or manual escalation.
It is distinct from remedy, accountability, delegation,
authority, permission, consent, agreement, attestation,
certification, notification, and error recovery: remedy
governs what the harmed subject or party gets,
accountability who must answer, delegation the transfer
of exercise, authority the right itself, notification
that someone was told, and error recovery how a surface
returns from a failed read or act, while escalation
governs the move itself — its exact trigger and harm,
subject, current tier and owner, next tier and owner,
condition and quantifier (this one, each, both, all, or
none), threshold, deadline and clock, acknowledgement,
handoff evidence, scope and limits, de-escalation,
exhaustion, expiry, and what it does not cover. An
escalation can be raised yet unacknowledged, acknowledged
yet unaccepted, and complete for one subject while silent
on another; sending a notification is never by itself an
escalation, raising severity is never by itself a handoff,
retrying is never by itself escalation, and absence of an
escalation statement is never proof that none is owed
unless the subject and harm denominator is named. Two
escalations derived from one toast, cache, or push are
never independent escalations. A private key, token, or
secret beside the escalation result is never escalation
text and is never re-shown. It changes no surface,
implements nothing, waives no gate, and claims no
sign-off. Open pull requests are pending and receive no
credit; only merged `dev` evidence counts.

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
| Escalation presentation, naming, acceptance | Quantum UI Lead — UI/UX | Frontend #1 | QA |
| Shared escalation treatment, pilot, drawer shell, agent-detail connection | Frontend #1 | Frontend #1 | QA, UI/UX acceptance |
| Section adoption, drawer connection in own sections | Frontend #2 | Frontend #2 | QA, UI/UX acceptance |
| Trigger and harm, subject, current and next tier and owner, condition, threshold, deadline, acknowledgement, handoff evidence, scope, limits, de-escalation, exhaustion, expiry, verification, and consequence semantics | Backend | Backend | QA |
| Release, server, credential and server-token matters | DevOps | DevOps | QA |
| Verification only | QA | QA | Manager |
| Final verdict and exact merge order | Senior manager | Employer's Muse merges | QA verdict per PR |

No owner approves its own exception. QA only verifies
and does not own a fix. UI/UX does not implement panel
code unless a manager task explicitly expands scope.
Backend publishes the trigger and harm, subject, current
and next tier and owner, condition, threshold, deadline,
acknowledgement, handoff evidence, scope, limits,
de-escalation, exhaustion, expiry, and verification;
UI/UX states how that escalation is presented, named,
and reached. Neither may invent the other's half: the
escalation surface never states escalated, acknowledged,
undetermined, or selected Backend did not publish, and no
escalation is derived from a red badge, a louder toast, a
missing row, a primary button, an enabled control, or a
guess that available, reachable, or relaying means the
next owner accepted the subject.

## 2. Escalation on merged `dev` today

No escalation component ships, and what happens when a
failure outgrows its first owner is rebuilt per surface
under competing words. Across the twelve panel script,
markup, and style files checked on merged `dev`,
`escalat` appears zero times, while `rollback` appears
31, `retry` 112, `restore` 79, `repair` 29, and
`forced-colors` zero; whether the word is a version
rolled back after a failed start, a profile rolled back
on a timer, a repair applied to a bottleneck, a backup
restored over live config, or a loader retried is carried
by adjacency and local labels, and no surface names the
trigger and harm, the subject, the current tier and owner,
the next tier and owner, the condition, the threshold,
the deadline, the acknowledgement, the handoff evidence,
the de-escalation, the exhaustion, and what the escalation
does not cover beside the control it stands over.

Severity escalation is the fullest grammar and still
local. The peer that needs synchronisation honestly
carries a warn badge and the words "mesh unverified"
beside it (`app.js:1501-1502`, `3735-3736`), the update
review honestly states the previous binary is kept for
rollback and restored if the new panel does not start
(`app.js:5298-5299`), and a rolled-back panel honestly
says which version did not start and to see the Logs tab
before trying again (`app.js:5086-5090`). Yet no surface
names what condition moves any of these to a next tier,
who that next owner is, by what deadline they must
acknowledge, or what happens when the warning is ignored,
so raised, merely louder, acknowledged, and unreported
share one warn badge and one toast grammar and severity
is read as handoff.

Owner escalation is a second grammar, a different party
named only in prose. The mesh profile honestly arms the
agent's automatic 120 s rollback and asks for confirmation
in the banner to keep it (`mesh.js:104-107`), carries the
timer in the push toast (`mesh.js:1566-1568`), and offers
Confirm (keep) and Rollback now beside the countdown
(`mesh.js:2028-2042`); credential surfaces honestly name
an 825-day issuing authority (`app.js:726`) and a
read-only contents scope in `<bdi>` (`index.html:3215`).
Yet no surface names who owns the subject before the
timer expires, who owns it after, whether silence is
acceptance or refusal, or how the handoff is proved, and
permission failures collapse 403, 404, and rate-limit
into one "Permission insufficient" (`app.js:4947`), so
escalated, merely timed out, refused, and unreported
share one banner and expiry is read as transfer.

Time escalation is a third grammar, a deadline with no
next owner. Quick Repair honestly names what it does
before commit and lists what was applied when the backend
returns it (`app.js:8838-8841`, `8855-8860`), the
reverse-path diagnosis honestly separates Show plan from
Apply fix with before and after verdicts
(`app.js:8492-8516`), and backup restore honestly states
before commit that it overwrites existing configs and
restarts services (`app.js:8030-8036`). Yet no surface
names by when a failed repair, an unchanged after-verdict,
or a failed restore must move to a next owner, who that
owner is, or what acknowledgement closes the clock,
beyond a raw error toast (`app.js:8861-8863`), so
escalated, merely attempted, partially repaired, and
unreported share one primary button and trying is read
as escalation.

Remedy-failure and manual escalation is a fourth grammar,
another attempt read as redress. Error states honestly
offer a real Retry control that re-runs the loader that
rendered them (`app.js:106-113`, `132-158`), feed failures
honestly keep a Retry beside the named failure
(`app.js:13356`, `13713`, `14371-14376`), and peer removal
honestly arms for five seconds with an Undo inside the
card (`app.js:1574-1593`). Yet no surface names what
replaces the attempts when they are exhausted, who may
escalate manually, what the next owner receives, or how
de-escalation returns the subject when the harm clears,
so escalated, merely retried, undone in time, and never
offered share one secondary button and trying again is
read as escalation. `title=` appears 115 times across the
checked files, with no declared rule for which escalation
explanation a surface uses.

## 3. The escalation contract

- **Escalation must earn its place.** The escalation
  surface is presented only when it names a real,
  Backend-published trigger and harm, subject, current
  and next tier and owner, condition, threshold,
  deadline, acknowledgement, handoff evidence, scope,
  limits, de-escalation, exhaustion, expiry, verifier,
  verification, and consequence, and a manager verdict
  records why that variant, rather than a state word, a
  severity label, or direct labelling, carries the
  meaning. Escalation never creates an escalated,
  acknowledged, undetermined, or admitted escalation
  Backend did not publish, never substitutes for a
  heading, caption, or empty state, and operational
  status is never carried by the escalation alone.
  Inventing the escalation dialect per section, and
  calling severity, owner, time, and remedy-failure
  escalation the same escalation without declared
  semantics, are forbidden.
- **One family, named variants, declared semantics.**
  Escalation is exactly one of: severity escalation
  (named condition, from-tier, to-tier, acknowledgement);
  owner escalation (named current owner, next owner,
  handoff proof, silence rule); time escalation (named
  deadline and clock, next owner, acknowledgement that
  closes the clock); remedy-failure or manual escalation
  (named exhausted remedy or manual actor, next owner,
  what the next owner receives); de-escalation (named
  clearing condition, returning owner, proof); or internal
  handling declared as not escalation (a louder toast, a
  retry, or a severity recolour with no handoff). Each
  variant states its trigger and harm, subject, current
  and next tier and owner, condition, threshold, deadline,
  acknowledgement, handoff evidence, scope, limits,
  de-escalation, exhaustion, expiry, and verification in
  the same declaration and is never a second badge, toast,
  or bare dash in escalation clothing.
- **Escalation never shrinks silently.** Raising severity,
  notifying, retrying, or letting a timer expire never by
  itself discharges the handoff: every escalation names
  what moves, what stays with the current owner, and who
  still owes the remainder, a partial escalation is named
  partial in words, and a downstream acknowledgement never
  discharges an upstream harm early. An escalation wider
  than the harm, an unaccepted escalation, or a subject
  outside the named scope is exceeded or unescalated,
  named in words, and never silently clamped to the
  covered part.
- **Escalated, acknowledged or expired, and never raised
  are three facts.** Escalated names a subject moved to a
  named next tier and owner inside its scope, limits, and
  deadline, acknowledged or expired names an escalation
  the next owner accepted or that no longer stands,
  including every downstream subject the shortfall reaches,
  and never raised names a harm no escalation has
  established; expiring soon, unverified, mismatched,
  conditionally escalated, undetermined, unreported, and
  not applicable are further distinct facts. Each is named
  in words and never collapsed into one badge, toast, dash,
  disabled control, or success signal. An escalated subject
  is never merely present, running, enrolled, relaying,
  enabled, or newer, an unescalated subject is never
  promised from absence alone, and a notified party is
  never escalated-to by adjacency.
- **Current and next owner are stated in words, never a
  silent escalation.** Every surface names its trigger and
  harm, the subject, the current tier and owner, the next
  tier and owner, the condition and threshold, the deadline
  and clock, the acknowledgement, the handoff evidence,
  the scope and limits, the verifier, the escalation time,
  the expiry, the verification, the de-escalation owner,
  and who owns the subject while acknowledgement is
  pending, in FA and EN where the surface does not already
  name them ("this subject moves from this owner to the
  named next owner when this condition is met; silence is
  named beside it", "escalation for these findings;
  acknowledgement and exhaustion named beside it"), and any
  badge or toast only reinforces the word. Trigger, harm,
  subject, tier, owner, condition, threshold, deadline,
  acknowledgement, handoff evidence, and de-escalation are
  Backend facts and are never decided by a browser timer, a
  severity comparison, a cached fetch, or colour alone;
  `title` alone is never the criteria, and card, table, and
  inspector never disagree about the current owner, next
  owner, or result. Acting on behalf is disclosed beside
  the act, never dressed as the next owner's own act, and
  the result outlives its toast beside the subject, without
  ever re-showing a secret.
- **Consequence is stated before commit.** Acting on the
  escalation where acting on the result disconnects,
  retires, excludes, overwrites, or strands consumers — an
  escalated agent, a subject handed to an owner who cannot
  act, a peer left holding unescalated state — states that
  fate, what survives downstream, when the current owner
  stops, what further escalation or de-escalation exists,
  and what cannot be returned before the operator commits,
  confirms with focus on Cancel where the act is
  destructive, and never hides fate behind a generic
  confirm; a subject that merely remains unescalated states
  its standing with the same prominence, and no surface
  lets the operator discover loss of escalation from a
  disconnection.
- **Unknown, loading, and failed are three states.** An
  unreported or unavailable harm, owner, evidence link, or
  escalation result is named in words and never a bare
  dash, a hidden hint, an empty status, or a silently
  swallowed fetch; a failed escalation names the failure,
  whether the current owner and its downstream subjects
  still stand and what harm remains, and the retry or
  further escalation, and never leaves a standing subject
  dressed as escalated, and a state shown before a fresh
  read is labelled with its read time. State text follows
  the single copy system in section 7.
- **One control pattern per variant.** Each variant
  declares one action pattern — review escalation, raise
  or decline escalation, acknowledge escalation, or
  read-only declaration — with its keyboard model stated
  once; destructive and coexisting acts are never one
  unlabelled button, and the same fact is never a button
  in one surface and a silent switch in another without a
  verdict recording why. Acting on the escalation states
  whether it applies immediately or on restart, what it
  interrupts, what survives, and what the de-escalation is
  or that none exists, before the operator commits.
- **Defaults and absence keep their meaning.** Escalated,
  acknowledged, never raised, conditionally escalated,
  undetermined, exceeded, expired, unreported, and not
  applicable are different facts, each named in words;
  none is encoded only as 0, an empty field, a missing row,
  a bare dash, a greyed card, a vanished toast, or a
  default the browser supplies. A changed current owner,
  next owner, scope, or verification is never changed
  silently: the current owner and scope and the owner and
  scope that will apply are both named before saving, and
  an empty or invalid field is rejected in words, never
  parsed into no subject, never-raised, or a default
  lifetime.
- **Exactness end to end.** Display, copy, and submission
  carry exactly the published trigger and harm, subject,
  current and next tier and owner, condition, threshold,
  deadline, and resulting state; remaining escalation time
  is named with its clock and never silently replaces the
  deadline, the escalation result is never shown without
  its harm, subject, current owner, and next owner, and a
  secret beside the escalation result is never escalation
  text. Card, table, map, inspector, and event log carry
  the same harm, subject, current owner, next owner, and
  result, or name why they differ.
- **Type and colour come from tokens only.** Escalation
  text is set from the declared token at or above the 12px
  floor, selected geometry comes from spacing tokens, and
  literal sizes are retired. Escalated, acknowledged,
  never raised, undetermined, exceeded, and expired states
  are never carried by accent colour, badge, dot, ring,
  greyed row, or glyph alone; the state reads in words.
- **Direction and values stay honest.** Visual order, DOM
  order, tab order, and assistive-technology order agree in
  FA/RTL and EN/LTR; technical owner names and values stay
  one token isolated in `<bdi>` under Q4, owner words stay
  with them, escalation order reads current to next in both
  directions, and no mirroring reverses escalated and
  acknowledged, current and next owner, upstream and
  downstream, Iran and foreign, or remaining and elapsed.
  Fixed agent order under D4 is never re-sorted by
  escalation.
- **Escalation keeps its identity and actions.** Each
  surface names its current and next owner in words;
  escalation, fate, and result are stated beside them and
  never by colour or glyph alone, and any action inside or
  beside the escalation result is a real control keeping
  the 32px fine-pointer and 44px touch floors. No criteria,
  reason, or result is reachable only by hover, `title`, or
  a toast that has already vanished.
- **Size and survival are declared.** The escalation result
  wraps with its surface without clipping harm, subject,
  current owner, next owner, evidence, deadline,
  consequence, or actions at 1440/1024/768/375 and 200%
  zoom, never pushes the page into horizontal scroll, and a
  truncating history is a named variant with a
  keyboard-reachable path to the full escalation list, never
  an omitted row alone. In forced-colors, current and next
  owner identity and state survive in system colours and
  words; under reduced-motion, state changes still without
  moving content or implying a pass that did not happen.

## 4. Proposal gate

Every escalation change is one record naming: the change
class (add, re-variant, re-word, restyle, remove); why a
state word, a severity label, or direct labelling cannot
carry the meaning as well; the trigger and harm, subject,
current and next tier and owner identity, condition,
threshold, deadline, acknowledgement, handoff evidence,
scope, limits, de-escalation, exhaustion, expiry,
verification anchor, and consequence semantics as
published by Backend, including what happens on silence,
refusal, failure, compromise, expiry, and de-escalation
and when the escalation takes effect; the variant and its
control pattern and escalated/acknowledged-or-expired/
never-raised standard; the surfaces and sections affected;
the harm, subject, current owner, next owner, and call-site
denominator counted on merged `dev` before the change,
script-injected markup included; escalation wording in FA
and EN; truncation, wrap, and scroll behaviour; direction
behaviour in FA/RTL and EN/LTR; the executing and accepting
owners; the single denominator that will move; and the
rollback, which is the exact merge commit to revert. A
record missing any field is returned, not accepted.
Repurposing the escalation to fake a pass, hide an
unescalated subject, widen the escalation silently, shrink
the harm silently, or carry state is forbidden. No data,
threshold, or effect is invented here; an unescalated claim
stays unbuilt. An assessment without a manager verdict
changes nothing and receives no credit; a pending pull
request never moves a tally.

## 5. Escalation verification, every change

Escalation is per surface, never per subject in isolation,
in FA and EN, light and dark.

- Every escalation answer actually takes effect with its
  declared variant and semantics: the declared trigger and
  harm, subject, current and next tier and owner, condition,
  threshold, deadline, acknowledgement, handoff evidence,
  scope, limits, de-escalation, and verification are present
  at that call site, verified in the rendered layout, not
  assumed from the control name.
- The result is announced with its harm, subject, current
  owner, next owner, and deadline; escalated, acknowledged
  or expired, and never raised read in words, and empty,
  loading, and failed states are named, never a standing
  subject dressed as escalated, a bare dash, a hidden hint,
  or a silently swallowed read.
- A destructive act on the escalation is provably stated
  before commit with focus on Cancel, including the
  downstream shortfall, and an unescalated subject provably
  names its standing beside the control.
- Visual, DOM, tab, and assistive order agree in both
  directions; the value and its words stay together,
  escalation order stays current to next, and no
  escalated/acknowledged, current/next-owner, or
  remaining/elapsed pair is silently reversed.
- At 1440/1024/768/375 and 200% zoom, no harm, subject,
  current owner, next owner, evidence, deadline,
  consequence, or action is hidden, clipped, or pushed into
  page horizontal scroll, and actions keep the 32/44 floors.
- Harm, subject, current owner, next owner, and deadline
  read from words beside the escalation; removing colour
  and badge styling loses no information.
- Focus survives update and re-render; escalation controls
  are reachable by keyboard with effect announced, a
  destructive edit confirms with focus on Cancel, and the
  escalation change never strands focus or removes its
  value.
- In forced-colors, no identity or state signal was
  secretly carried by colour or tint; under reduced-motion,
  escalation transitions still without moving content.

A surface that cannot be verified is recorded as
unverified with its owner and next step, never rounded up
to a pass. Green CI alone is never escalation acceptance,
and code reading alone never passes an effect or wording
item.

## 6. Migration and verification

1. **Propose** — the record from section 4, with the
   denominator counted on merged `dev`, script literals
   and injected markup included.
2. **Verdict** — the senior manager decides; UI/UX states
   the variant, control pattern, and state standard before
   the verdict, not after.
3. **Implement** — Frontend #1 changes the shared escalation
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
  Escalation state and empty text follow the same standard;
  no escalation word is baked into markup in one language
  only.
- **DD1 — D5 amended.** Agent detail is an inline-end
  detail drawer; the separate detail page is removed;
  dialog is only for confirmation or a limited form.
  Frontend #1 owns both the drawer shell and the
  agent-detail connection; UI/UX owns text and acceptance;
  QA verifies; Frontend #2 owns drawer connection only in
  its own sections. The escalation surface inside that
  drawer follows this process, and closing the drawer
  returns focus to the invoking action. This is a decision,
  not an implementation claim.
- **P0 gates.** `entConfirm` initial focus on the danger
  button (`app.js:260`) and the shadowed `setBtnLoading`
  (`app.js:117` versus `1542`) with dead `aria-busy` block
  acceptance in every section until closed with merged
  evidence. No escalation change waives either gate; a
  destructive escalation action still confirms with focus
  on Cancel, and a busy action still announces busy.
- D1 (no bulk in phase 2) and D4 (fixed agent order, no
  sorting) stand. No stale threshold is invented; D3/D12/Q1
  require Backend/QA evidence, so no escalation surface
  labels a subject escalated or not escalated from an
  invented comparison, and no bulk-escalation pattern is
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
into one escalation score. The escalation change names the
single denominator it moves; moving a tally requires merged
evidence re-measured on that denominator.

## 9. Readiness matrix

Six sections × eight checks = 48. Checks: C1 ownership
named, C2 one family with named variants and semantics
only, C3 current and next owner identity in words, C4 harm,
condition, threshold, deadline, acknowledgement, handoff
evidence, de-escalation, exhaustion, and named states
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
and next owner identity, harm, condition, threshold,
deadline, acknowledgement, handoff evidence and named
states, direction, and keyboard/touch/RTL/forced-colors are
partial because warn badges, rollback timers, repair plans
and applied steps, restore overwrite warnings, retry
controls, and undo windows read in words while trigger and
harm, current and next tier and owner, acknowledgement,
handoff proof, de-escalation, and exhaustion never appear,
with unknown, loading, and failed collapsed into absences
and no forced-colors layer, while both P0 gates and
screenshot evidence fail in every section. Screenshots are
**0/108**; no section acceptance, compliance, or sign-off
is claimed.

## 10. Backlog

| ID | Item | Owner |
| --- | --- | --- |
| ESC1 | Manager verdict adopting this escalation process | Manager, UI/UX |
| ESC2 | One escalation family, named variants and semantics; retire dialects | Frontend #1, UI/UX |
| ESC3 | Trigger and harm, subject, current and next tier and owner, condition, threshold, deadline, acknowledgement, handoff evidence, scope, limits, de-escalation, exhaustion, expiry, verification, and consequence declared for every variant, FA and EN | Frontend #1, Backend |
| ESC4 | Harm, subject, current owner, next owner, condition, threshold, deadline, acknowledgement, and handoff evidence in words beside the subject, never a silent escalation or vanished toast | Frontend #1, QA |
| ESC5 | Unknown, loading, and failed escalation states named, subject and downstream standing or not | Frontend #2, Backend |
| ESC6 | Direction parity visual/DOM/tab/assistive, current-to-next order both directions | Frontend #2, UI/UX |
| ESC7 | One control pattern per variant, consequence and exhaustion before commit, focus survival | Frontend #1, QA |
| ESC8 | Escalation state labels in FA/EN, one copy system | UI/UX, Frontend #2 |
| ESC9 | Close both P0 gates with merged evidence | Frontend #1, QA |
| ESC10 | Produce the 108 screenshots before any sign-off | QA, DevOps, UI/UX |

Dependency: none hard; this process is independent and
should be decided before the next severity, owner, time,
remedy-failure, or manual escalation change so variant,
trigger and harm, subject, current and next tier and owner,
condition, threshold, deadline, acknowledgement, handoff
evidence, de-escalation, and exhaustion apply from the
start. It takes its exact place after a fresh manager
verdict; the design-docs index update remains last, after
a recount.
